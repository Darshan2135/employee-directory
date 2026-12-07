import type { ChangeEvent } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setSearch } from "../store/store";

const Filter = () => {
  const search = useAppSelector((state) => state.employees.search);
  const dispatch = useAppDispatch();

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(event.target.value));
  };

  return (
    <section className="employee-filter">
      <h2>Filter</h2>

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={handleSearch}
      />

      <input type="button" value="RESET" onClick={() => dispatch(setSearch(""))} />
    </section>
  );
};

export default Filter;