import { Schema, model } from 'mongoose';

const preceptorshipSchema = new Schema(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teacher: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    career: {
      type: Schema.Types.ObjectId,
      ref: 'Career',
      required: true,
    },
    topic: {
      type: String,
      required: [true, 'Topic is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
    },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

preceptorshipSchema.methods.toJSON = function () {
  const { _id, ...preceptorship } = this.toObject();
  return { id: _id, ...preceptorship };
};

export default model('Preceptorship', preceptorshipSchema);
