import React from 'react'
import Input from './Input'
import { FaSearch } from 'react-icons/fa'

function SearchBar( { value , onChange, ref}) {
  return (
    <Input
    label="Search"
    type="search"
    name="search"
    placeholder="Search by title or club"
    value={value}
    onChange={onChange}
    icon={<FaSearch></FaSearch>}
    ref={ref}

    />
  )
}

export default SearchBar
