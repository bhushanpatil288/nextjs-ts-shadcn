import { Button } from "../../ui/button"
import ExamplesLayout from "./ExamplesLayout"

type ButtonsProps = {
  heading: string
}

const Buttons = ({heading} :ButtonsProps) => {
  return (
    <ExamplesLayout heading={heading}>
      <div className="text-center mt-3">
        <Button variant={"default"} size={"xs"}>click</Button>
        <Button variant={"secondary"} size={"sm"}>click</Button>
        <Button variant={"destructive"} size={"lg"}>click</Button>
        <Button variant={"ghost"} size={"lg"}>click</Button>
        <Button variant={"link"} size={"lg"}>click</Button>
      </div>
    </ExamplesLayout>
  )
}

export default Buttons