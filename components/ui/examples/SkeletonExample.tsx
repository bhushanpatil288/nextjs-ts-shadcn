import ExamplesLayout from './ExamplesLayout'
import { Skeleton } from '../../ui/skeleton'
import { Card, CardContent, CardHeader } from "../../ui/card"

type headingProp = {
  heading: string;
}


const SkeletonExample = ({ heading }: headingProp) => {
  return (
    <ExamplesLayout heading={heading}>
      <div className='flex justify-center'>
        <Card className="w-full max-w-xs">
          <CardHeader>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full" />
          </CardContent>
        </Card>
      </div>
    </ExamplesLayout>
  )
}

export default SkeletonExample