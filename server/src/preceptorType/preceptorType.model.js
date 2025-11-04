import { Schema, model } from 'mongoose';

const preceptorTypeSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Preceptor type name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

export default model('PreceptorType', preceptorTypeSchema);
