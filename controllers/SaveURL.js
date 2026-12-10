import { URLs } from "../models/url.js";
import { generateShortId } from "../utils/keys.js";

export const SaveURL = async (req, res) => {
  const { longUrl } = req.body;
  try {
    const shortId = generateShortId(7);
    const newURL = new URLs({ longUrl: longUrl, shortId: shortId });
    await newURL.save();
    const shortURL = `https://tinyurlserver-production-93172c5f.up.railway.app/${shortId}`;
    res.status(200).json({
      ok: true,
      shortURL: shortURL,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      err: err,
    });
  }
};