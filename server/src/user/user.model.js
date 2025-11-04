import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: false,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    passwordHash: {
      type: String,
      required: false,
    },
    code: {
      type: String,
      required: false,
      trim: true,
    },
    roleId: {
      type: Schema.Types.ObjectId,
      ref: 'Role',
      required: false,
      //required: [true, "Role ID is required"],
    },
    preceptorTypeId: {
      type: Schema.Types.ObjectId,
      ref: 'PreceptorType',
      required: false,
      //required: [true, "Preceptor type ID is required"],
    },
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Student',
      },
    ],
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

export default model('User', userSchema);
