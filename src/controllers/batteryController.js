import {
  insertBatteryData,
  getBatteryDataById,
  getBatteryFieldById,
  getBatteryFieldByIdAndTimeRange,
} from "../models/batteryModel.js";

export async function postBatteryData(req, res, next) {
  try {
    const result = await insertBatteryData(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function getBatteryById(req, res, next) {
  try {
    res.json(await getBatteryDataById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function getBatteryField(req, res, next) {
  try {
    const { id, field } = req.params;
    const { start, end } = req.query;

    if (start && end) {
      return res.json(await getBatteryFieldByIdAndTimeRange(id, field, start, end));
    }

    res.json(await getBatteryFieldById(id, field));
  } catch (err) {
    next(err);
  }
}
