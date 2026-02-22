import * as yup from 'yup';

export const registerSchema = yup.object({
  name: yup.string().required('El nombre es requerido').min(2, 'Mínimo 2 caracteres'),
  email: yup.string().required('El email es requerido').email('Email inválido'),
  password: yup.string().required('La contraseña es requerida').min(6, 'Mínimo 6 caracteres'),
});

export const loginSchema = yup.object({
  email: yup.string().required('El email es requerido').email('Email inválido'),
  password: yup.string().required('La contraseña es requerida'),
});
