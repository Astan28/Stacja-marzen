// A hidden form field real visitors never see or fill in. Bots that fill every
// input still submit it, so the server can quietly reject those submissions.
export const HONEYPOT_FIELD_NAME = 'website'
