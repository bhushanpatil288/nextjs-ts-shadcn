import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "../../ui/input-otp"
import ExamplesLayout from "./ExamplesLayout"

type headingProp = {
  heading: string;
}

const InputOtp = ({heading}: headingProp) => {
  return (
    <ExamplesLayout heading={heading}>
      <div className="flex justify-center mt-3">
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    </ExamplesLayout>
  )
}

export default InputOtp