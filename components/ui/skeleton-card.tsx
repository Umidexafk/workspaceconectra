import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SkeletonCard = () => {
  return (
    <Card className="border-border/50 bg-card/50">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div>
              <Skeleton className="h-5 w-32 mb-2" />
              <Skeleton className="h-4 w-48" />
            </div>
          </div>
          <Skeleton className="h-8 w-8 rounded" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <Skeleton className="h-8 w-8 rounded-full border-2 border-background" />
              <Skeleton className="h-8 w-8 rounded-full border-2 border-background" />
              <Skeleton className="h-8 w-8 rounded-full border-2 border-background" />
            </div>
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
};

export default SkeletonCard;