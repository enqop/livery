import { fromPixels } from "../theme/index.js";

const SIDE = 64;

/** Reads the colours of a picture here in the browser. It is sent nowhere. */
export async function colorsOfPicture(file: Blob) {
  // react-doctor-disable-next-line react-doctor/no-create-object-url-without-revoke -- `finally` gives it back
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = SIDE;
    canvas.height = SIDE;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return {};
    context.drawImage(image, 0, 0, SIDE, SIDE);
    return fromPixels(context.getImageData(0, 0, SIDE, SIDE).data);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** The first picture in what was dropped or pasted. */
export const pictureIn = (data: DataTransfer | null) =>
  [...(data?.files ?? [])].find((file) => file.type.startsWith("image/"));
