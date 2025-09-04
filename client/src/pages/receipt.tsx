import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Printer, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Patient } from "@shared/schema";

export default function Receipt() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const mrNumber = params.mrNumber;

  const { data: patient, isLoading, error } = useQuery({
    queryKey: [`/api/patients/${mrNumber}`],
    enabled: !!mrNumber,
  });

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    setLocation("/patient-list");
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Patient Not Found</h1>
          <p className="text-gray-600 mb-4">
            The patient with MR Number "{mrNumber}" could not be found.
          </p>
          <Button onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patient List
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto animate-fade-in-up">
        {/* Print Actions - Hide when printing */}
        <div className="no-print mb-6 flex justify-between items-center">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to List
          </Button>
          <Button onClick={handlePrint} className="clinic-btn-primary">
            <Printer className="h-4 w-4 mr-2" />
            Print Receipt
          </Button>
        </div>

        {/* Receipt */}
        <Card className="border-2 border-primary">
          <CardHeader className="clinic-gradient text-white text-center">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">Sri Satya Eye Care and Opticals</h1>
              <p className="text-lg">Patient Examination Receipt</p>
              <p className="text-sm opacity-90">
                Address:Hiramandlam ,near Rtc Bus Stand | Phone: +91 9573693655 | Email:srisatyaeyecare@gmail.com
              </p>
            </div>
          </CardHeader>
          
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold text-primary">Patient Details</h2>
              <p className="text-gray-600">Receipt Date: {new Date().toLocaleDateString()}</p>
            </div>

            {/* Personal Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-primary mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Full Name:</span>
                  <span>{patient.name}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">MR Number:</span>
                  <span>{patient.mrNumber}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Age:</span>
                  <span>{patient.age} years</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Gender:</span>
                  <span>{patient.gender}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Mobile Number:</span>
                  <span>+91 {patient.mobile}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Date of Examination:</span>
                  <span>{patient.examDate}</span>
                </div>
              </div>
              <div className="flex justify-between border-b py-2 mt-4">
                <span className="font-medium text-primary">Address:</span>
                <span className="text-right max-w-md">{patient.address}</span>
              </div>
            </div>

            {/* Medical Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-primary mb-4">Medical Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Chief Complaint:</span>
                  <span className="text-right max-w-md">{patient.chiefComplaint || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Power of Right Eye:</span>
                  <span>{patient.rightEyePower || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Power of Left Eye:</span>
                  <span>{patient.leftEyePower || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Add Power:</span>
                  <span>{patient.addPower || "N/A"}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span className="font-medium text-primary">Diagnosis:</span>
                  <span>{patient.diagnosis || "N/A"}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t-2 border-primary pt-6 text-center">
              <p className="text-gray-600 mb-2">
                Thank you for choosing Sri Satya Eye Care and Opticals
              </p>
              <p className="text-sm text-gray-500">
                For any queries, please contact us at  +91 9573693655 or srisatyaeyecare@gmail.com
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
