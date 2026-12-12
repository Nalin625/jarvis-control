// Face photos for the five people in the city, in order: [you, friend 2, friend 3, friend 4, friend 5].
// Each entry is a square photo as a data: URL. Leave an entry null to use the built-in placeholder face.
// build.sh copies this file into the phone app; the photos are embedded there, so nothing is downloaded.
window.FACE_PHOTOS = [null, null, null, null, null];
window.FACE_NAMES = null;   // e.g. ['YOU', 'B2', 'PARI', 'SITARA', 'RUDRANSH']; null keeps the defaults
