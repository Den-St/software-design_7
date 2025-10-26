import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import  { type ParentCreateForm, ParentCreateSchema } from '../schemas';
import { useCreateParent } from '../api';
import { useNavigate } from '@tanstack/react-router';

export function ParentCreatePage() {
  const navigate = useNavigate();
  const create = useCreateParent();

  const { register, handleSubmit, formState: { errors } } = useForm<ParentCreateForm>({
    resolver: zodResolver(ParentCreateSchema),
  });

  const onSubmit = (data: ParentCreateForm) => {
    create.mutate(data, {
      onSuccess: () => navigate({ to: '/parents' }),
    });
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Додати батька</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor='firstName'>Ім'я</label>
          <input {...register('firstName')} className="w-full p-2 border rounded" />
          {errors.firstName && <p className="text-red-500">{errors.firstName.message}</p>}
        </div>

        <div>
          <label htmlFor='lastName'>Прізвище</label>
          <input {...register('lastName')} className="w-full p-2 border rounded" />
          {errors.lastName && <p className="text-red-500">{errors.lastName.message}</p>}
        </div>

        <div>
          <label htmlFor='email'>Email</label>
          <input {...register('email')} className="w-full p-2 border rounded" />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor='phone'>Телефон</label>
          <input {...register('phone')} className="w-full p-2 border rounded" />
          {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
        </div>

        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          disabled={create.isPending}
          type="submit"
        >
          {create.isPending ? 'Створення...' : 'Створити'}
        </button>
      </form>
    </div>
  );
}
