// Face photos for the five characters, in order: [you, BLAZE, NOVA, VIPER, GHOST].
// Each entry is a square photo as a data: URL. Leave an entry null to use the built-in placeholder face.
// build.sh copies this file into the phone app; the photos are embedded there, so nothing is downloaded.
window.FACE_PHOTOS = [null, null, null, null, null];
window.FACE_NAMES = null;   // e.g. ['RAVI', 'ANIL', 'MEERA', 'JOHN', 'SARA']; null keeps the defaults
