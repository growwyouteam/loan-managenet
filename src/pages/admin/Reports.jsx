import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { FileText, Download } from 'lucide-react'

export default function Reports() {
  const reports = [
    { name: 'Portfolio Report', description: 'Complete loan portfolio analysis' },
    { name: 'Disbursement Report', description: 'Loan disbursement summary' },
    { name: 'Collection Report', description: 'Payment collection details' },
    { name: 'NPA Report', description: 'Non-performing assets analysis' },
    { name: 'Customer Report', description: 'Customer demographics and behavior' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reports & Exports</h1>
        <p className="text-muted-foreground">Generate and download system reports</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <Card key={report.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {report.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
              <div className="flex gap-2">
                <Button size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  CSV
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
