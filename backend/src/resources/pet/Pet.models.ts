import { Schema, model, Document, Types } from 'mongoose';

export interface IPet extends Document {
  name: string;
  species: string;
  breed: string;
  sex: string;
  birthDate: Date;
  color?: string;
  observations?: string;
  ownerId?: Types.ObjectId;
}

const petSchema = new Schema<IPet>({
  name: { type: String, required: true },
  species: { type: String, required: true },
  breed: { type: String, required: true },
  sex: { type: String, required: true },
  birthDate: { type: Date, required: true },
  color: String,
  observations: String,
  ownerId: { type: Types.ObjectId, ref: 'Owner' },
}, { timestamps: true });

export const Pet = model<IPet>('Pet', petSchema);
