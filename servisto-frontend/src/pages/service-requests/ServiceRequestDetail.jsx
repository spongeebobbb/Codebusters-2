import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator"; // Add this component
import { format } from 'date-fns';

export function ServiceRequestDetail({ request, isOpen, onOpenChange }) {
  if (!request) return null;

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Complete': return 'success';
      case 'Assigned': return 'default';
      case 'In Progress': return 'secondary';
      case 'Dispatch Failed': return 'destructive';
      case 'Pending':
      default: return 'outline';
    }
  };

  const getSeverityBadgeVariant = (severity) => {
     switch (severity) {
      case 'Critical': return 'destructive';
      case 'Medium': return 'secondary';
      case 'Low':
      default: return 'outline';
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-4">
          <SheetTitle>{request.title}</SheetTitle>
          <SheetDescription>
            Created on {format(new Date(request.createdAt), 'PPP p')}
          </SheetDescription>
        </SheetHeader>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Issue Image</h4>
            <img src={request.imageUrl} alt="Service Request Issue" className="rounded-lg border object-cover w-full" />
          </div>

          <Separator />
          
          <div>
            <h4 className="font-semibold mb-2">Request Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <span className="text-muted-foreground">Status</span>
              <Badge variant={getStatusBadgeVariant(request.status)} className="w-fit">{request.status}</Badge>
              
              <span className="text-muted-foreground">Requester</span>
              <span>{request.user?.name || 'N/A'}</span>
              
              <span className="text-muted-foreground">Requester Email</span>
              <span>{request.user?.email || 'N/A'}</span>
              
              <span className="text-muted-foreground">Technician</span>
              <span>{request.assignedTechnician?.user?.name || 'Not Assigned'}</span>
            </div>
          </div>

          <Separator />

          <div>
            <h4 className="font-semibold mb-2">AI Analysis</h4>
            {request.aiAnalysis ? (
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Category</span>
                <span>{request.aiAnalysis.category || 'N/A'}</span>
                
                <span className="text-muted-foreground">Sub-Category</span>
                <span>{request.aiAnalysis.subCategory || 'N/A'}</span>

                <span className="text-muted-foreground">Severity</span>
                 <Badge variant={getSeverityBadgeVariant(request.aiAnalysis.severity)} className="w-fit">
                    {request.aiAnalysis.severity || 'Unknown'}
                 </Badge>

                <span className="text-muted-foreground">Confidence</span>
                <span>{request.aiAnalysis.confidence ? `${(request.aiAnalysis.confidence * 100).toFixed(0)}%` : 'N/A'}</span>
                
                <span className="text-muted-foreground col-span-2">Details</span>
                <ul className="list-disc pl-5 col-span-2">
                  {request.aiAnalysis.details?.map((detail, i) => <li key={i}>{detail}</li>)}
                </ul>
              </div>
            ) : <p className="text-sm text-muted-foreground">No AI analysis available.</p>}
          </div>

          <Separator />

          <div>
            <h4 className="font-semibold mb-2">Status History</h4>
            <ul className="space-y-2 text-sm">
              {request.history?.map((h, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Badge variant="outline">{h.status}</Badge>
                  <span className="text-muted-foreground"> at {format(new Date(h.timestamp), 'Pp')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}