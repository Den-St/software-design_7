import { useParams, useNavigate } from '@tanstack/react-router';
import { useParent, useUpdateParent } from '../api';
import { useForm } from 'react-hook-form';
import  {type ParentCreateForm, ParentUpdateSchema} from '../schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';

export function ParentEditPage() {
  const { parentId } = useParams({ from: '/parents/$parentId' });
  const id = Number(parentId);

  const { data: parent, isLoading } = useParent(id);
  const update = useUpdateParent();
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ParentCreateForm>({
      resolver: zodResolver(ParentUpdateSchema),
    });

  useEffect(() => {
    if (parent) {
      reset({
        firstName: parent.firstName,
        lastName: parent.lastName,
        phone: parent.phone,
        email: parent.email,
      });
    }
  }, [parent, reset]);

  const onSubmit = (data: ParentCreateForm) => {
    update.mutate(
      { id, data },
      { onSuccess: () => navigate({ to: '/parents' }) },
    );
  };

  if (isLoading || !parent) return <div>Завантаження...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Редагувати батька: {parent.firstName} {parent.lastName}
      </h1>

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
          disabled={update.isPending}
          type="submit"
        >
          {update.isPending ? 'Збереження...' : 'Зберегти'}
        </button>
      </form>
    </div>
  );
}
