import { URLs } from "../models/url.js";
import { setCache,getCache } from "../utils/redis.js";


export const RedirectURL = async (req, res) => {
  const { shortId } = req.params;
  try {
    const cachedUrl = await getCache(shortId);
    if (cachedUrl) {
      return res.redirect(cachedUrl.longUrl);
    }
    const resUrls = await URLs.find({ shortId: shortId });
    const element = resUrls[0];
    await setCache(shortId, element); 
    res.redirect(element.longUrl);
  } catch (err) {
    res.status(500).json({
      ok: false,
      err: err
    });
  }
};

