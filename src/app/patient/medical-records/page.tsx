'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function MedicalRecordsPage() {
  // This is a placeholder for fetching real medical records.
  const medicalRecords: any[] = [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Medical Records</h1>
        <p className="text-muted-foreground">View your medical history, test results, and reports.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Documents</CardTitle>
          <CardDescription>
            All your uploaded reports and clinical summaries will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {medicalRecords.length === 0 ? (
            <div className="text-center py-12">
               <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>No Medical Records Found</AlertTitle>
                <AlertDescription>
                  You do not have any medical records with us yet. Your records will appear here once they are available.
                </AlertDescription>
              </Alert>
            </div>
          ) : (
            <div>
              {/* Placeholder for future record list */}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
