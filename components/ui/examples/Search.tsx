import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import ExamplesLayout from './ExamplesLayout'

type headingProp = {
  heading: string;
}

const Search = ({ heading }:headingProp) => {
  return (
    <ExamplesLayout heading={heading}>
      <div className='flex gap-1 justify-center items-center'>
        <Input placeholder='Search...' />
        <Button>Search</Button>
      </div>
    </ExamplesLayout>
  )
}

export default Search