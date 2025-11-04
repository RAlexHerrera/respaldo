import { Schema, model } from 'mongoose';

const commentSchema = new Schema(
  {
    comment: {
      type: String,
      required: [true, 'Comment is required'],
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
  },
  { _id: false }
);

const studentSchema = new Schema(
  {
    person_first_name: { type: String, required: true },
    person_last_name: { type: String, required: true },
    person_cui: { type: String },
    person_phone1: { type: String },
    person_religion: { type: String },
    person_carne: { type: String, required: true },
    center_name: { type: String },
    career_name: { type: String, required: true },
    career_code: { type: String, required: true },
    career_type: { type: String },
    cycle_year: { type: Number, required: true },
    student_id: { type: Number },
    group_ct_id: { type: Number },
    group_name: { type: String, required: true },
    inscription_observations: { type: String },
    preceptorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      //required: [true, "Role ID is required"],
    },
    // Comentario
    comments: [commentSchema],
  },
  { versionKey: false, timestamps: true }
);

export default model('Student', studentSchema);
