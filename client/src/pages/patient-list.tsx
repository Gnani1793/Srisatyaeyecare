import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search, Filter, Download, FileText, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { searchPatientSchema, type SearchPatient, type Patient } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function PatientList() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchResults, setSearchResults] = useState<Patient[] | null>(null);

  const form = useForm<SearchPatient>({
    resolver: zodResolver(searchPatientSchema),
    defaultValues: {
      name: "",
      mrNumber: "",
      mobile: "",
      gender: "",
      diagnosis: "",
      dateFrom: "",
      dateTo: "",
    },
  });

  const { data: allPatients, isLoading } = useQuery({
    queryKey: ["/api/patients"],
  });

  const searchMutation = useMutation({
    mutationFn: async (criteria: SearchPatient) => {
      const response = await apiRequest("POST", "/api/patients/search", criteria);
      return response.json();
    },
    onSuccess: (results) => {
      setSearchResults(results);
      toast({
        title: "Search completed",
        description: `Found ${results.length} patients matching your criteria.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Search failed",
        description: error.message || "An error occurred while searching.",
        variant: "destructive",
      });
    },
  });

  const onSearch = (data: SearchPatient) => {
    // Filter out empty values and "all" selections
    const criteria = Object.fromEntries(
      Object.entries(data).filter(([_, value]) => value !== "" && value !== undefined && value !== "all")
    ) as SearchPatient;
    
    searchMutation.mutate(criteria);
  };

  const clearSearch = () => {
    form.reset();
    setSearchResults(null);
  };

  const handleExportCSV = () => {
    window.open("/api/patients/export/csv", "_blank");
  };

  const handleViewReceipt = (mrNumber: string) => {
    setLocation(`/receipt/${mrNumber}`);
  };

  const displayedPatients = searchResults || allPatients || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="animate-fade-in-up">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Patient Records</h1>

        {/* Search Section */}
        <Card className="clinic-card mb-8">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSearch)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Search by Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter patient name" className="clinic-input" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="mrNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Search by MR Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter MR number" className="clinic-input" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="mobile"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Search by Mobile</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter mobile number" className="clinic-input" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Filter by Gender</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="All Genders" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="all">All Genders</SelectItem>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="diagnosis"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Filter by Diagnosis</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="All Diagnoses" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="all">All Diagnoses</SelectItem>
                            <SelectItem value="Myopia">Myopia</SelectItem>
                            <SelectItem value="Hyperopia">Hyperopia</SelectItem>
                            <SelectItem value="Astigmatism">Astigmatism</SelectItem>
                            <SelectItem value="Presbyopia">Presbyopia</SelectItem>
                            <SelectItem value="Cataract">Cataract</SelectItem>
                            <SelectItem value="Glaucoma">Glaucoma</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dateFrom"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date From</FormLabel>
                        <FormControl>
                          <Input type="date" className="clinic-input" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dateTo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date To</FormLabel>
                        <FormControl>
                          <Input type="date" className="clinic-input" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    type="submit"
                    disabled={searchMutation.isPending}
                    className="clinic-btn-primary"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                  <Button type="button" variant="outline" onClick={clearSearch}>
                    <Filter className="h-4 w-4 mr-2" />
                    Clear
                  </Button>
                  <Button type="button" variant="outline" onClick={handleExportCSV}>
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Patient Table */}
        <Card className="clinic-card">
          <CardHeader>
            <CardTitle className="text-primary">
              Patient Records ({displayedPatients.length} {searchResults ? "found" : "total"})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-12 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>MR Number</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Mobile</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Diagnosis</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedPatients.map((patient) => (
                      <TableRow key={patient.id} className="hover:bg-accent/50">
                        <TableCell className="font-medium">{patient.mrNumber}</TableCell>
                        <TableCell>{patient.name}</TableCell>
                        <TableCell>{patient.age}</TableCell>
                        <TableCell>{patient.gender}</TableCell>
                        <TableCell>{patient.mobile}</TableCell>
                        <TableCell>{patient.examDate}</TableCell>
                        <TableCell>{patient.diagnosis || "N/A"}</TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewReceipt(patient.mrNumber)}
                          >
                            <Receipt className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {displayedPatients.length === 0 && !isLoading && (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center text-gray-500 py-8">
                          {searchResults !== null
                            ? "No patients found matching your search criteria."
                            : "No patients found. Add your first patient to get started."}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
