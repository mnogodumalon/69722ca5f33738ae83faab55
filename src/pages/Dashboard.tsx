import { useState, useEffect, useMemo } from 'react';
import type { Testsubjekte, Testdefinitionen, Testergebnisse } from '@/types/app';
import { APP_IDS } from '@/types/app';
import { LivingAppsService, extractRecordId, createRecordUrl } from '@/services/livingAppsService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { format, parseISO, formatDistance, subDays, isAfter } from 'date-fns';
import { de } from 'date-fns/locale';
import { AlertCircle, Plus, RefreshCw, ChevronRight, FlaskConical, FileCheck } from 'lucide-react';

// Arc progress component for hero pass rate
function ArcProgress({ percentage, size = 200 }: { percentage: number; size?: number }) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcSweep = 0.75; // 270 degrees
  const arcLength = circumference * arcSweep;
  const progressLength = arcLength * (percentage / 100);
  const rotation = 135; // Start from bottom-left

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Background arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeLinecap="round"
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={strokeWidth}
          strokeDasharray={`${progressLength} ${circumference}`}
          strokeLinecap="round"
          className="transition-all duration-600 ease-out"
          style={{
            filter: 'drop-shadow(0 0 6px hsl(175 55% 35% / 0.3))',
          }}
        />
      </svg>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ transform: 'translateY(-8px)' }}
      >
        <span className="text-5xl md:text-6xl font-bold text-foreground">
          {Math.round(percentage)}%
        </span>
        <span className="text-muted-foreground text-sm mt-1">Bestanden</span>
      </div>
    </div>
  );
}

// Status badge component
function ResultBadge({ status }: { status: string | undefined }) {
  if (!status) return null;

  const variants: Record<string, { label: string; className: string }> = {
    bestanden: {
      label: 'Bestanden',
      className: 'bg-[hsl(160_45%_92%)] text-[hsl(160_50%_30%)] hover:bg-[hsl(160_45%_88%)]',
    },
    nicht_bestanden: {
      label: 'Nicht bestanden',
      className: 'bg-[hsl(0_60%_93%)] text-[hsl(0_65%_40%)] hover:bg-[hsl(0_60%_88%)]',
    },
    teilweise_bestanden: {
      label: 'Teilweise',
      className: 'bg-[hsl(35_80%_92%)] text-[hsl(35_85%_35%)] hover:bg-[hsl(35_80%_88%)]',
    },
    abgebrochen: {
      label: 'Abgebrochen',
      className: 'bg-muted text-muted-foreground hover:bg-muted/80',
    },
  };

  const variant = variants[status] || variants.abgebrochen;

  return (
    <Badge variant="outline" className={`${variant.className} border-0 font-medium`}>
      {variant.label}
    </Badge>
  );
}

// Loading skeleton
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6 font-['Space_Grotesk',sans-serif]">
      <div className="max-w-7xl mx-auto">
        {/* Header skeleton */}
        <div className="flex justify-between items-center mb-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-36" />
        </div>

        {/* Mobile layout skeleton */}
        <div className="md:hidden space-y-6">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center">
              <Skeleton className="h-48 w-48 rounded-full" />
            </CardContent>
          </Card>
          <div className="flex gap-4">
            <Skeleton className="h-16 flex-1" />
            <Skeleton className="h-16 flex-1" />
            <Skeleton className="h-16 flex-1" />
          </div>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full" />
            </CardContent>
          </Card>
        </div>

        {/* Desktop layout skeleton */}
        <div className="hidden md:grid md:grid-cols-[65%_35%] gap-6">
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6 flex flex-col items-center">
                <Skeleton className="h-64 w-64 rounded-full" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-48" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-72 w-full" />
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardContent className="pt-4">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-8 w-16" />
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-40" />
              </CardHeader>
              <CardContent className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-14 w-full" />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Error state component
function ErrorState({ error, onRetry }: { error: Error; onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 font-['Space_Grotesk',sans-serif]">
      <Alert variant="destructive" className="max-w-md">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Fehler beim Laden</AlertTitle>
        <AlertDescription className="mt-2">
          <p className="mb-3">{error.message}</p>
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Erneut versuchen
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  );
}

// Empty state component
function EmptyState({ onAddTest }: { onAddTest: () => void }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 font-['Space_Grotesk',sans-serif]">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <FlaskConical className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Noch keine Testergebnisse</h2>
        <p className="text-muted-foreground mb-6">
          Starten Sie Ihren ersten Test, um hier Ergebnisse zu sehen.
        </p>
        <Button onClick={onAddTest}>
          <Plus className="h-4 w-4 mr-2" />
          Ersten Test starten
        </Button>
      </div>
    </div>
  );
}

// New test dialog/form component
function NewTestDialog({
  open,
  onOpenChange,
  subjects,
  definitions,
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subjects: Testsubjekte[];
  definitions: Testdefinitionen[];
  onSuccess: () => void;
}) {
  const [formData, setFormData] = useState({
    subjekt_auswahl: '',
    test_auswahl: '',
    durchfuehrender_vorname: '',
    durchfuehrender_nachname: '',
    resultat: '',
    notizen: '',
    messergebnisse: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeSubjects = subjects.filter((s) => s.fields.status === 'aktiv');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Format current datetime as YYYY-MM-DDTHH:MM (no seconds!)
      const now = new Date();
      const datum_zeit = format(now, "yyyy-MM-dd'T'HH:mm");

      const apiData = {
        subjekt_auswahl: formData.subjekt_auswahl
          ? createRecordUrl(APP_IDS.TESTSUBJEKTE, formData.subjekt_auswahl)
          : undefined,
        test_auswahl: formData.test_auswahl
          ? createRecordUrl(APP_IDS.TESTDEFINITIONEN, formData.test_auswahl)
          : undefined,
        datum_zeit,
        durchfuehrender_vorname: formData.durchfuehrender_vorname || undefined,
        durchfuehrender_nachname: formData.durchfuehrender_nachname || undefined,
        resultat: formData.resultat || undefined,
        notizen: formData.notizen || undefined,
        messergebnisse: formData.messergebnisse || undefined,
      };

      await LivingAppsService.createTestdurchfuehrungEntry(apiData);
      onSuccess();
      onOpenChange(false);
      setFormData({
        subjekt_auswahl: '',
        test_auswahl: '',
        durchfuehrender_vorname: '',
        durchfuehrender_nachname: '',
        resultat: '',
        notizen: '',
        messergebnisse: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unbekannter Fehler');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-primary" />
            Neuen Test durchführen
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="subjekt">Was wird getestet?</Label>
            <Select
              value={formData.subjekt_auswahl}
              onValueChange={(v) => setFormData({ ...formData, subjekt_auswahl: v })}
            >
              <SelectTrigger id="subjekt">
                <SelectValue placeholder="Testsubjekt auswählen..." />
              </SelectTrigger>
              <SelectContent>
                {activeSubjects.map((s) => (
                  <SelectItem key={s.record_id} value={s.record_id}>
                    {s.fields.subjekt_name || 'Unbenannt'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="test">Welcher Test?</Label>
            <Select
              value={formData.test_auswahl}
              onValueChange={(v) => setFormData({ ...formData, test_auswahl: v })}
            >
              <SelectTrigger id="test">
                <SelectValue placeholder="Testdefinition auswählen..." />
              </SelectTrigger>
              <SelectContent>
                {definitions.map((d) => (
                  <SelectItem key={d.record_id} value={d.record_id}>
                    {d.fields.test_name || 'Unbenannt'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vorname">Vorname</Label>
              <Input
                id="vorname"
                value={formData.durchfuehrender_vorname}
                onChange={(e) =>
                  setFormData({ ...formData, durchfuehrender_vorname: e.target.value })
                }
                placeholder="Max"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nachname">Nachname</Label>
              <Input
                id="nachname"
                value={formData.durchfuehrender_nachname}
                onChange={(e) =>
                  setFormData({ ...formData, durchfuehrender_nachname: e.target.value })
                }
                placeholder="Mustermann"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Ergebnis</Label>
            <RadioGroup
              value={formData.resultat}
              onValueChange={(v) => setFormData({ ...formData, resultat: v })}
              className="grid grid-cols-2 gap-2"
            >
              <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer">
                <RadioGroupItem value="bestanden" id="bestanden" />
                <Label htmlFor="bestanden" className="cursor-pointer font-normal">
                  Bestanden
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer">
                <RadioGroupItem value="nicht_bestanden" id="nicht_bestanden" />
                <Label htmlFor="nicht_bestanden" className="cursor-pointer font-normal">
                  Nicht bestanden
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer">
                <RadioGroupItem value="teilweise_bestanden" id="teilweise_bestanden" />
                <Label htmlFor="teilweise_bestanden" className="cursor-pointer font-normal">
                  Teilweise
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent cursor-pointer">
                <RadioGroupItem value="abgebrochen" id="abgebrochen" />
                <Label htmlFor="abgebrochen" className="cursor-pointer font-normal">
                  Abgebrochen
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notizen">Notizen (optional)</Label>
            <Textarea
              id="notizen"
              value={formData.notizen}
              onChange={(e) => setFormData({ ...formData, notizen: e.target.value })}
              placeholder="Beobachtungen während des Tests..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="messergebnisse">Messergebnisse (optional)</Label>
            <Textarea
              id="messergebnisse"
              value={formData.messergebnisse}
              onChange={(e) => setFormData({ ...formData, messergebnisse: e.target.value })}
              placeholder="Messwerte, Zahlen, etc..."
              rows={2}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Abbrechen
            </Button>
            <Button type="submit" className="flex-1" disabled={submitting}>
              {submitting ? 'Speichern...' : 'Test speichern'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Test detail sheet
function TestDetailSheet({
  result,
  subjects,
  definitions,
  open,
  onOpenChange,
}: {
  result: Testergebnisse | null;
  subjects: Testsubjekte[];
  definitions: Testdefinitionen[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!result) return null;

  const subjectId = extractRecordId(result.fields.testsubjekt_referenz);
  const definitionId = extractRecordId(result.fields.testdefinition_referenz);

  const subject = subjectId ? subjects.find((s) => s.record_id === subjectId) : null;
  const definition = definitionId ? definitions.find((d) => d.record_id === definitionId) : null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <FileCheck className="h-5 w-5 text-primary" />
            Testergebnis Details
          </SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-6">
          <div className="flex items-center justify-between">
            <ResultBadge status={result.fields.ergebnis_status} />
            <span className="text-sm text-muted-foreground">
              {result.fields.durchfuehrungsdatum
                ? format(parseISO(result.fields.durchfuehrungsdatum), 'dd.MM.yyyy HH:mm', {
                    locale: de,
                  })
                : '-'}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Testsubjekt</p>
              <p className="font-medium">{subject?.fields.subjekt_name || 'Unbekannt'}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Testdefinition</p>
              <p className="font-medium">{definition?.fields.test_name || 'Unbekannt'}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Durchgeführt von</p>
              <p className="font-medium">
                {result.fields.tester_vorname || result.fields.tester_nachname
                  ? `${result.fields.tester_vorname || ''} ${result.fields.tester_nachname || ''}`.trim()
                  : '-'}
              </p>
            </div>

            {result.fields.beobachtungen && (
              <div>
                <p className="text-sm text-muted-foreground">Beobachtungen</p>
                <p className="whitespace-pre-wrap">{result.fields.beobachtungen}</p>
              </div>
            )}

            {result.fields.messwerte && (
              <div>
                <p className="text-sm text-muted-foreground">Messwerte</p>
                <p className="whitespace-pre-wrap font-mono text-sm bg-muted p-3 rounded-md">
                  {result.fields.messwerte}
                </p>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// Main Dashboard component
export default function Dashboard() {
  const [results, setResults] = useState<Testergebnisse[]>([]);
  const [subjects, setSubjects] = useState<Testsubjekte[]>([]);
  const [definitions, setDefinitions] = useState<Testdefinitionen[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<Testergebnisse | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [r, s, d] = await Promise.all([
        LivingAppsService.getTestergebnisse(),
        LivingAppsService.getTestsubjekte(),
        LivingAppsService.getTestdefinitionen(),
      ]);
      setResults(r);
      setSubjects(s);
      setDefinitions(d);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unbekannter Fehler'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Calculate stats for the last 30 days
  const stats = useMemo(() => {
    const thirtyDaysAgo = subDays(new Date(), 30);

    const recentResults = results.filter((r) => {
      if (!r.fields.durchfuehrungsdatum) return false;
      try {
        return isAfter(parseISO(r.fields.durchfuehrungsdatum), thirtyDaysAgo);
      } catch {
        return false;
      }
    });

    const total = recentResults.length;
    const passed = recentResults.filter((r) => r.fields.ergebnis_status === 'bestanden').length;
    const failed = recentResults.filter(
      (r) =>
        r.fields.ergebnis_status === 'nicht_bestanden' ||
        r.fields.ergebnis_status === 'abgebrochen'
    ).length;

    const passRate = total > 0 ? (passed / total) * 100 : 0;

    const activeSubjects = subjects.filter((s) => s.fields.status === 'aktiv').length;
    const totalDefinitions = definitions.length;

    return {
      total,
      passed,
      failed,
      passRate,
      activeSubjects,
      totalDefinitions,
    };
  }, [results, subjects, definitions]);

  // Calculate trend data for chart
  const trendData = useMemo(() => {
    const thirtyDaysAgo = subDays(new Date(), 30);
    const data: { date: string; passRate: number; label: string }[] = [];

    // Group results by day
    const byDay = new Map<string, { passed: number; total: number }>();

    results.forEach((r) => {
      if (!r.fields.durchfuehrungsdatum) return;
      try {
        const date = parseISO(r.fields.durchfuehrungsdatum);
        if (!isAfter(date, thirtyDaysAgo)) return;
        const dayKey = format(date, 'yyyy-MM-dd');

        if (!byDay.has(dayKey)) {
          byDay.set(dayKey, { passed: 0, total: 0 });
        }

        const dayData = byDay.get(dayKey)!;
        dayData.total++;
        if (r.fields.ergebnis_status === 'bestanden') {
          dayData.passed++;
        }
      } catch {
        // Skip invalid dates
      }
    });

    // Fill in all days and calculate pass rate
    for (let i = 29; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dayKey = format(date, 'yyyy-MM-dd');
      const dayData = byDay.get(dayKey);

      data.push({
        date: dayKey,
        label: format(date, 'dd.MM'),
        passRate: dayData && dayData.total > 0 ? (dayData.passed / dayData.total) * 100 : 0,
      });
    }

    return data;
  }, [results]);

  // Recent results sorted by date
  const recentResults = useMemo(() => {
    return [...results]
      .filter((r) => r.fields.durchfuehrungsdatum)
      .sort((a, b) => {
        const dateA = a.fields.durchfuehrungsdatum || '';
        const dateB = b.fields.durchfuehrungsdatum || '';
        return dateB.localeCompare(dateA);
      });
  }, [results]);

  // Create lookup maps for subjects and definitions
  const subjectMap = useMemo(() => {
    const map = new Map<string, Testsubjekte>();
    subjects.forEach((s) => map.set(s.record_id, s));
    return map;
  }, [subjects]);

  const definitionMap = useMemo(() => {
    const map = new Map<string, Testdefinitionen>();
    definitions.forEach((d) => map.set(d.record_id, d));
    return map;
  }, [definitions]);

  const handleTestSuccess = () => {
    loadData();
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={loadData} />;
  }

  if (results.length === 0 && subjects.length === 0) {
    return <EmptyState onAddTest={() => setDialogOpen(true)} />;
  }

  return (
    <div className="min-h-screen bg-background font-['Space_Grotesk',sans-serif]">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">Test-Management</h1>
          <Button onClick={() => setDialogOpen(true)} className="hidden md:flex">
            <Plus className="h-4 w-4 mr-2" />
            Neuen Test starten
          </Button>
          <Button onClick={() => setDialogOpen(true)} size="sm" className="md:hidden">
            <Plus className="h-4 w-4 mr-1" />
            Test starten
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {/* Mobile Layout */}
        <div className="md:hidden space-y-6 pb-24">
          {/* Hero Pass Rate */}
          <Card className="shadow-sm">
            <CardContent className="pt-6 pb-4 flex flex-col items-center">
              <ArcProgress percentage={stats.passRate} size={200} />
              <p className="text-muted-foreground text-sm mt-2">Letzte 30 Tage</p>
            </CardContent>
          </Card>

          {/* Quick Stats Row */}
          <div className="flex gap-4 justify-around px-2">
            <div className="text-center">
              <p className="text-2xl font-semibold">{stats.total}</p>
              <p className="text-xs text-muted-foreground">Tests</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-destructive">{stats.failed}</p>
              <p className="text-xs text-muted-foreground">Fehlgeschlagen</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold">{stats.activeSubjects}</p>
              <p className="text-xs text-muted-foreground">Aktive Subjekte</p>
            </div>
          </div>

          {/* Trend Chart */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Testverlauf</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="passRateGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(175 55% 35%)" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="hsl(175 55% 35%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 10 }}
                      stroke="hsl(var(--muted-foreground))"
                      tickLine={false}
                      axisLine={false}
                      interval={6}
                    />
                    <YAxis
                      tick={{ fontSize: 10 }}
                      stroke="hsl(var(--muted-foreground))"
                      tickLine={false}
                      axisLine={false}
                      domain={[0, 100]}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                      formatter={(value: number) => [`${Math.round(value)}%`, 'Pass-Rate']}
                    />
                    <Area
                      type="monotone"
                      dataKey="passRate"
                      stroke="hsl(175 55% 35%)"
                      strokeWidth={2}
                      fill="url(#passRateGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Tests */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Letzte Tests</CardTitle>
            </CardHeader>
            <CardContent className="px-3">
              <div className="space-y-1">
                {recentResults.slice(0, 5).map((result) => {
                  const subjectId = extractRecordId(result.fields.testsubjekt_referenz);
                  const defId = extractRecordId(result.fields.testdefinition_referenz);
                  const subject = subjectId ? subjectMap.get(subjectId) : null;
                  const def = defId ? definitionMap.get(defId) : null;

                  return (
                    <div
                      key={result.record_id}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                      onClick={() => {
                        setSelectedResult(result);
                        setSheetOpen(true);
                      }}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">
                          {subject?.fields.subjekt_name || 'Unbekannt'}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {def?.fields.test_name || 'Unbekannt'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 ml-3">
                        <ResultBadge status={result.fields.ergebnis_status} />
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  );
                })}
                {recentResults.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    Noch keine Testergebnisse vorhanden
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-[65%_35%] gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Hero Pass Rate Card */}
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-8 pb-6 flex flex-col items-center">
                <ArcProgress percentage={stats.passRate} size={280} />
                <p className="text-muted-foreground text-sm mt-4">Letzte 30 Tage</p>
                <p className="text-muted-foreground text-xs">
                  {stats.passed} von {stats.total} Tests bestanden
                </p>
              </CardContent>
            </Card>

            {/* Trend Chart Card */}
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>Testverlauf (letzte 30 Tage)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="passRateGradientDesktop" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(175 55% 35%)" stopOpacity={0.15} />
                          <stop offset="100%" stopColor="hsl(175 55% 35%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="label"
                        tick={{ fontSize: 11 }}
                        stroke="hsl(var(--muted-foreground))"
                        tickLine={false}
                        axisLine={{ stroke: 'hsl(var(--border))' }}
                        interval={4}
                      />
                      <YAxis
                        tick={{ fontSize: 11 }}
                        stroke="hsl(var(--muted-foreground))"
                        tickLine={false}
                        axisLine={{ stroke: 'hsl(var(--border))' }}
                        domain={[0, 100]}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          fontSize: '13px',
                        }}
                        formatter={(value: number) => [`${Math.round(value)}%`, 'Pass-Rate']}
                        labelFormatter={(label) => `Datum: ${label}`}
                      />
                      <Area
                        type="monotone"
                        dataKey="passRate"
                        stroke="hsl(175 55% 35%)"
                        strokeWidth={2}
                        fill="url(#passRateGradientDesktop)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-4 pb-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Tests durchgeführt
                  </p>
                  <p className="text-3xl font-bold mt-1">{stats.total}</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-4 pb-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Fehlgeschlagen
                  </p>
                  <p className="text-3xl font-bold mt-1 text-destructive">{stats.failed}</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-4 pb-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Aktive Subjekte
                  </p>
                  <p className="text-3xl font-bold mt-1">{stats.activeSubjects}</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-4 pb-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Definierte Tests
                  </p>
                  <p className="text-3xl font-bold mt-1">{stats.totalDefinitions}</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Tests List */}
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle>Letzte Testergebnisse</CardTitle>
              </CardHeader>
              <CardContent className="px-3">
                <div className="space-y-1">
                  {recentResults.slice(0, 8).map((result) => {
                    const subjectId = extractRecordId(result.fields.testsubjekt_referenz);
                    const defId = extractRecordId(result.fields.testdefinition_referenz);
                    const subject = subjectId ? subjectMap.get(subjectId) : null;
                    const def = defId ? definitionMap.get(defId) : null;

                    return (
                      <div
                        key={result.record_id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors group"
                        onClick={() => {
                          setSelectedResult(result);
                          setSheetOpen(true);
                        }}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">
                            {subject?.fields.subjekt_name || 'Unbekannt'}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {def?.fields.test_name || 'Unbekannt'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-3">
                          <ResultBadge status={result.fields.ergebnis_status} />
                          <span className="text-xs text-muted-foreground hidden group-hover:inline">
                            {result.fields.durchfuehrungsdatum
                              ? formatDistance(
                                  parseISO(result.fields.durchfuehrungsdatum),
                                  new Date(),
                                  { addSuffix: true, locale: de }
                                )
                              : ''}
                          </span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    );
                  })}
                  {recentResults.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      Noch keine Testergebnisse vorhanden
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Mobile Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t md:hidden">
        <Button className="w-full h-12" onClick={() => setDialogOpen(true)}>
          <Plus className="h-5 w-5 mr-2" />
          Neuen Test starten
        </Button>
      </div>

      {/* New Test Dialog */}
      <NewTestDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        subjects={subjects}
        definitions={definitions}
        onSuccess={handleTestSuccess}
      />

      {/* Test Detail Sheet */}
      <TestDetailSheet
        result={selectedResult}
        subjects={subjects}
        definitions={definitions}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  );
}
