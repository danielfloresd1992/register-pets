import { Schema, model, Document, Types } from 'mongoose';



export interface IOwner extends Document {
  documentNumber: string;
  phone: string;
  email?: string;
  name: string;
  address: string;
  municipality: string;
  state?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactPhone2?: string;
  howFound: string;
  termsAccepted: boolean;
  termsAcceptedAt?: Date;
  registeredById?: string;
  createdAt?: Date;
  updatedAt?: Date;
}



const ownerSchema = new Schema<IOwner>({
  documentNumber: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  email: { type: String, unique: true, sparse: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  municipality: { type: String, required: true },
  state: String,
  emergencyContactName: { type: String, required: true },
  emergencyContactPhone: { type: String, required: true },
  emergencyContactPhone2: String,
  howFound: { type: String, required: true },
  termsAccepted: { type: Boolean, required: true },
  termsAcceptedAt: Date,
  registeredById: { type: Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export const Owner = model<IOwner>('Owner', ownerSchema);
