import Buttons from "@/components/ui/examples/ButtonExample"
import {NavigationMenuDemo} from "@/components/ui/examples/NavMenu"
import InputOtp from "@/components/ui/examples/InputOtp"
import SkeletonExample from "@/components/ui/examples/SkeletonExample"
import Search from "@/components/ui/examples/Search"

const NextApp = () => {
  return (
    <div className="container mx-auto my-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 mx-10">
          <Buttons heading="Buttons" />
          <NavigationMenuDemo heading="Nav Menu"/>
          <InputOtp heading={"InputOTP"} />
          <SkeletonExample heading={"Skeleton"} />
          <Search heading={"Input"} />
      </div>
    </div>
  )
}

export default NextApp