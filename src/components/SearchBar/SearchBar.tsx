import toast from 'react-hot-toast';
import css from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleAction = (formData: FormData) => {
    const query = (formData.get('query') as string)?.trim() || '';

    if (query === '') {
      toast.error('Please enter your search query.');
      return;
    }

    onSubmit(query);
  };

  return (
    <header className={css.header}>
      <form action={handleAction} className={css.form}>
        <input
          type="text"
          name="query"
          className={css.input}
          autoComplete="off"
          autoFocus
          placeholder="Search movies..."
        />
        <button type="submit" className={css.button}>
          Search
        </button>
      </form>
    </header>
  );
}