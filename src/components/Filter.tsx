import type { ChangeEvent, Dispatch, SetStateAction } from "react";

interface FilterProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
}

const Filter = ({ search, setSearch }: FilterProps) => {
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  return (
    <div>
      <h2>Filter</h2>

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={handleSearch}
      />

      <input
        type="button"
        value="RESET"
        onClick={() => setSearch("")}
      />
    </div>
  );
};

export default Filter;