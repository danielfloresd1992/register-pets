import { Schema, model, Document, Types } from 'mongoose';

export interface IMedicalRecord extends Document {
  petId: Types.ObjectId;
  date: Date;
  diagnosis: string;
  treatment: string;
  evolution?: string;
  veterinarian: string;
  notes?: string;
}

const mrSchema = new Schema<IMedicalRecord>({
  petId: { type: Types.ObjectId, ref: 'Pet', required: true },
  date: { type: Date, default: Date.now },
  diagnosis: { type: String, required: true },
  treatment: { type: String, required: true },
  evolution: String,
  veterinarian: { type: String, required: true },
  notes: String
}, { timestamps: true });

export const MedicalRecord = model<IMedicalRecord>('MedicalRecord', mrSchema);
