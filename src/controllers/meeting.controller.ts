import { Request, Response } from 'express';
import { DateTime } from 'luxon';

type TimeSlot = {
  start: string;
  end: string;
  attendees: string[];
};

type Participant = {
  name: string;
  availability: Array<{ start: string; end: string }>;
};

type MeetingRequest = {
  durationRequestedInMn: number;
  participants: Participant[];
};

/**
 * Finds available meeting slots for participants
 * @param req Express request object
 * @param res Express response object
 */
export const findMeetingSlots = (req: Request, res: Response) => {
  try {
    const { durationRequestedInMn, participants } = req.body as MeetingRequest;

    if (participants.length === 0) {
      return res.status(200).json([]);
    }

    const durationInMs = Math.ceil(durationRequestedInMn / 30) * 30 * 60 * 1000;

    const allSlots = generateAllPossibleSlots(participants, durationInMs);
    const commonSlots = findCommonSlots(allSlots);
    const result = groupAndSortSlots(commonSlots);

    res.status(200).json(result);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    console.error('Error finding meeting slots:', errorMessage);
    res.status(500).json({ message: 'Error finding meeting slots', error: errorMessage });
  }
};

/**
 * Generates all possible time slots for all participants
 */
function generateAllPossibleSlots(
  participants: Participant[],
  durationInMs: number
): Map<string, Set<string>> {
  const slotMap = new Map<string, Set<string>>();

  participants.forEach(participant => {
    participant.availability.forEach(avail => {
      const start = DateTime.fromISO(avail.start);
      const end = DateTime.fromISO(avail.end);

      let currentStart = start;

      while (currentStart.plus({ milliseconds: durationInMs - 1 }) <= end) {
        const slotEnd = currentStart.plus({ milliseconds: durationInMs });
        const slotKey = `${currentStart.toISO()}/${slotEnd.toISO()}`;

        if (!slotMap.has(slotKey)) {
          slotMap.set(slotKey, new Set());
        }
        slotMap.get(slotKey)?.add(participant.name);

        currentStart = currentStart.plus({ minutes: 30 });
      }
    });
  });

  return slotMap;
}

/**
 * Finds slots that are common across participants
 */
function findCommonSlots(slotMap: Map<string, Set<string>>): TimeSlot[] {
  const commonSlots: TimeSlot[] = [];

  for (const [slotKey, attendees] of slotMap.entries()) {
    if (attendees.size > 0) {
      const [start, end] = slotKey.split('/');
      commonSlots.push({
        start,
        end,
        attendees: Array.from(attendees),
      });
    }
  }

  return commonSlots;
}

/**
 * Groups slots by number of attendees and sorts them
 */
function groupAndSortSlots(slots: TimeSlot[]): TimeSlot[] {
  const grouped = new Map<number, TimeSlot[]>();

  slots.forEach(slot => {
    const count = slot.attendees.length;
    if (!grouped.has(count)) {
      grouped.set(count, []);
    }
    grouped.get(count)?.push(slot);
  });

  for (const [_, group] of grouped) {
    group.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  }
  return Array.from(grouped.entries())
    .sort(([a], [b]) => b - a)
    .flatMap(([_, group]) => group);
}
