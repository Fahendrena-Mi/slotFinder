import { findMeetingSlots } from '@/controllers/meeting.controller';
import { validateMeetingRequest } from '@/validations/meeting.validation';
import { Router } from 'express';

const router = Router();

/**
 * @route   POST /meetings/slots
 * @desc    Find available meeting slots for participants
 * @access  Public
 */
router.post('/find-meeting-slots', validateMeetingRequest, findMeetingSlots);

export default router;
