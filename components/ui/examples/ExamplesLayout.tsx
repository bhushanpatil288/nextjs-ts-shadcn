import { ReactNode } from "react"

type ExamplesLayoutProps = {
  children: ReactNode;
  heading: string;
};

const ExamplesLayout = ({children, heading} :ExamplesLayoutProps) => {
  return (
    <div className="border rounded-xl shadow p-3 w-full">
      <h3 className="text-center">{heading}</h3>
      <div className="text-center mt-3">
        {children}
      </div>
    </div>
  )
}

export default ExamplesLayout