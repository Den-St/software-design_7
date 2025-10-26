import React, { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useStudent, useUpdateStudent } from '../api'; // Correct path for student API hooks
import { useParents } from '../../parents/api'; // Correct path for parent API hooks

export function StudentEditPage() {
  const { studentId } = useParams({ from: '/students/$studentId' }); // Get studentId from the URL
  const navigate = useNavigate(); // For navigation after successful update
  const { data: student, isLoading, isError, error } = useStudent(Number(studentId));
  const { data: parents, isLoading: isParentsLoading } = useParents();
  const updateMutation = useUpdateStudent();

  const [formData, setFormData] = useState<Partial<typeof student>>({});

  // Update formData when student data is fetched
  React.useEffect(() => {
    if (student) {
      setFormData(student);
    }
  }, [student]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(
      { id: Number(studentId), data: formData || {} },
      {
        onSuccess: () => {
          navigate({to: '/students'}); // Redirect to the students list page
        },
      }
    );
  };

  if (isLoading) return <div>Завантаження...</div>;
  if (isError) return <div>Помилка: {(error as any)?.message}</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Редагувати учня</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor='firstName' className="block text-sm font-medium mb-1">Ім'я</label>
          <input
            className="w-full border px-3 py-2 rounded"
            type="text"
            value={formData?.firstName || ''}
            onChange={(e) =>
              { setFormData({ ...formData, firstName: e.target.value }); }
            }
          />
        </div>
        <div className="mb-4">
          <label htmlFor='lastName' className="block text-sm font-medium mb-1">Прізвище</label>
          <input
            className="w-full border px-3 py-2 rounded"
            type="text"
            value={formData?.lastName || ''}
            onChange={(e) =>
              { setFormData({ ...formData, lastName: e.target.value }); }
            }
          />
        </div>
        <div className="mb-4">
          <label htmlFor='phone' className="block text-sm font-medium mb-1">Телефон</label>
          <input
            className="w-full border px-3 py-2 rounded"
            type="text"
            value={formData?.phone || ''}
            onChange={(e) =>
              { setFormData({ ...formData, phone: e.target.value }); }
            }
          />
        </div>
        <div className="mb-4">
          <label htmlFor='parentId' className="block text-sm font-medium mb-1">Батько</label>
          <select
            className="w-full border px-3 py-2 rounded"
            value={formData?.parentId || ''}
            onChange={(e) =>
              { setFormData({ ...formData, parentId: Number(e.target.value) }); }
            }
          >
            <option value="">Оберіть батька</option>
            {isParentsLoading ? (
              <option disabled>Завантаження...</option>
            ) : (
              parents?.map((parent) => (
                <option key={parent.id} value={parent.id}>
                  {parent.firstName} {parent.lastName}
                </option>
              ))
            )}
          </select>
        </div>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          type="submit"
        >
          Зберегти
        </button>
      </form>
    </div>
  );
}