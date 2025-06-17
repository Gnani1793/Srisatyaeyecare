import { useQuery } from "@tanstack/react-query";
import { Users, Calendar, TrendingUp, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/stat-card";
import { Link } from "wouter";
import { Patient } from "@shared/schema";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/stats"],
  });

  const { data: recentPatients, isLoading: patientsLoading } = useQuery({
    queryKey: ["/api/patients"],
    select: (data: Patient[]) => data.slice(0, 5), // Get only first 5 patients
  });

  const handleExportData = () => {
    window.open("/api/patients/export/csv", "_blank");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="animate-fade-in-up">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Patients"
            value={stats?.totalPatients || 0}
            icon={Users}
            color="primary"
            isLoading={statsLoading}
          />
          <StatCard
            title="Today's Appointments"
            value={stats?.todayPatients || 0}
            icon={Calendar}
            color="success"
            isLoading={statsLoading}
          />
          <StatCard
            title="This Month"
            value={stats?.monthlyPatients || 0}
            icon={TrendingUp}
            color="warning"
            isLoading={statsLoading}
          />
          <StatCard
            title="Success Rate"
            value="89%"
            icon={Eye}
            color="secondary"
            isLoading={false}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Patients */}
          <div className="lg:col-span-2">
            <Card className="clinic-card">
              <CardHeader>
                <CardTitle className="text-primary">Recent Patients</CardTitle>
              </CardHeader>
              <CardContent>
                {patientsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>MR Number</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Diagnosis</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentPatients?.map((patient) => (
                        <TableRow key={patient.id} className="hover:bg-accent/50">
                          <TableCell className="font-medium">{patient.name}</TableCell>
                          <TableCell>{patient.mrNumber}</TableCell>
                          <TableCell>{patient.examDate}</TableCell>
                          <TableCell>{patient.diagnosis || "N/A"}</TableCell>
                        </TableRow>
                      )) || (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-gray-500 py-8">
                            No patients found. Add your first patient to get started.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card className="clinic-card">
              <CardHeader>
                <CardTitle className="text-primary">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/patient-form">
                  <Button className="w-full clinic-btn-primary">
                    <Users className="h-4 w-4 mr-2" />
                    Add New Patient
                  </Button>
                </Link>
                <Link href="/patient-list">
                  <Button variant="outline" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    Search Patients
                  </Button>
                </Link>
                <Button variant="outline" className="w-full" onClick={handleExportData}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </CardContent>
            </Card>

            {/* Common Diagnoses */}
            {stats?.commonDiagnoses && stats.commonDiagnoses.length > 0 && (
              <Card className="clinic-card mt-6">
                <CardHeader>
                  <CardTitle className="text-primary">Common Diagnoses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats.commonDiagnoses.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{item.diagnosis}</span>
                        <span className="bg-accent text-primary px-2 py-1 rounded text-xs font-medium">
                          {item.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
