import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { DateTime } from 'luxon';

/**
 * Validates the meeting request body
 */
export const validateMeetingRequest = [
  // Check if request body exists
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.body) {
      return res.status(400).json({ message: 'Request body is required' });
    }
    next();
  },

  // Validate durationRequestedInMn
  (req: Request, res: Response, next: NextFunction) => {
    const { durationRequestedInMn } = req.body;

    if (typeof durationRequestedInMn !== 'number' || isNaN(durationRequestedInMn)) {
      return res.status(400).json({ message: 'durationRequestedInMn must be a number' });
    }

    if (durationRequestedInMn <= 0) {
      return res.status(400).json({ message: 'durationRequestedInMn must be greater than 0' });
    }

    next();
  },

  // Validate participants array
  (req: Request, res: Response, next: NextFunction) => {
    const { participants } = req.body;

    if (!Array.isArray(participants)) {
      return res.status(400).json({ message: 'participants must be an array' });
    }

    if (participants.length === 0) {
      return res.status(200).json([]);
    }

    // Validate each participant
    for (let i = 0; i < participants.length; i++) {
      const participant = participants[i];

      if (!participant.name || typeof participant.name !== 'string') {
        return res.status(400).json({
          message: `participants[${i}].name is required and must be a string`,
        });
      }

      if (!Array.isArray(participant.availability)) {
        return res.status(400).json({
          message: `participants[${i}].availability must be an array`,
        });
      }

      // Validate each availability slot
      for (let j = 0; j < participant.availability.length; j++) {
        const slot = participant.availability[j];

        if (!slot.start || !slot.end) {
          return res.status(400).json({
            message: `participants[${i}].availability[${j}] must have start and end properties`,
          });
        }

        const start = DateTime.fromISO(slot.start);
        const end = DateTime.fromISO(slot.end);

        if (!start.isValid || !end.isValid) {
          return res.status(400).json({
            message: `participants[${i}].availability[${j}] has invalid date format. Use ISO 8601 format (e.g., 2025-09-12T09:00:00)`,
          });
        }

        if (end <= start) {
          return res.status(400).json({
            message: `participants[${i}].availability[${j}].end must be after start`,
          });
        }
      }
    }

    next();
  },

  // Handle validation errors
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
