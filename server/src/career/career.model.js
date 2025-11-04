import { Schema, model } from 'mongoose';

const careerSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Career name is required'],
      unique: true,
      trim: true,
      maxLength: [100, 'Career name cannot exceed 100 characters'],
    },
    code: {
      type: String,
      required: [true, 'Career code is required'],
      unique: true,
      trim: true,
      maxLength: [10, 'Career code cannot exceed 10 characters'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxLength: [500, 'Description cannot exceed 500 characters'],
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

careerSchema.methods.toJSON = function () {
  const { _id, ...career } = this.toObject();
  return { id: _id, ...career };
};

export default model('Career', careerSchema);
