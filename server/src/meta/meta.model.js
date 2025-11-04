import { Schema, model } from 'mongoose';

const metaSchema = new Schema(
  {
    goalNumber: {
      type: Number,
      required: [true, 'Goal number is required'],
    },
    institutionalValue: {
      type: String,
      required: [true, 'Institutional value is required'],
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Meta name is required'],
      trim: true,
    },
    valor: {
      type: String,
      required: [true, 'Valor is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

export default model('Meta', metaSchema);
