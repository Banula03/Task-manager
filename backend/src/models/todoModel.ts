import mongoose, { Schema, Document } from 'mongoose';

export interface ITodo extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  isCompleted: boolean;
  priority: 'Low' | 'Medium' | 'High';
  category: 'General' | 'Work' | 'Personal' | 'Shopping' | 'Health';
  dueDate?: Date;
  completedAt?: Date;
}

const todoSchema: Schema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    isCompleted: {
      type: Boolean,
      required: true,
      default: false,
    },
    priority: {
      type: String,
      required: true,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    category: {
      type: String,
      required: true,
      enum: ['General', 'Work', 'Personal', 'Shopping', 'Health'],
      default: 'General',
    },
    dueDate: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ITodo>('Todo', todoSchema);
