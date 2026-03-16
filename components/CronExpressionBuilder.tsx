'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CircleCheck as CheckCircle2, Clock, Copy, Calendar } from 'lucide-react';

type FrequencyType = 'minute' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'custom';

interface CronConfig {
  frequency: FrequencyType;
  minute: string;
  hour: string;
  dayOfMonth: string;
  dayOfWeek: string;
}

const DAYS_OF_WEEK = [
  { value: '0', label: 'Sunday' },
  { value: '1', label: 'Monday' },
  { value: '2', label: 'Tuesday' },
  { value: '3', label: 'Wednesday' },
  { value: '4', label: 'Thursday' },
  { value: '5', label: 'Friday' },
  { value: '6', label: 'Saturday' }
];

const PRESETS = [
  { label: 'Every minute', expression: '* * * * *', description: 'Runs every minute' },
  { label: 'Every 5 minutes', expression: '*/5 * * * *', description: 'Runs every 5 minutes' },
  { label: 'Every hour', expression: '0 * * * *', description: 'Runs at minute 0 of every hour' },
  { label: 'Every day at midnight', expression: '0 0 * * *', description: 'Runs at 00:00 every day' },
  { label: 'Every day at 5:00 AM', expression: '0 5 * * *', description: 'Runs at 05:00 every day' },
  { label: 'Every Monday at 9:30 AM', expression: '30 9 * * 1', description: 'Runs at 09:30 every Monday' },
  { label: 'First day of month at midnight', expression: '0 0 1 * *', description: 'Runs at 00:00 on day 1 of every month' }
];

export default function CronExpressionBuilder() {
  const [config, setConfig] = useState<CronConfig>({
    frequency: 'daily',
    minute: '0',
    hour: '0',
    dayOfMonth: '*',
    dayOfWeek: '*'
  });
  const [cronExpression, setCronExpression] = useState('0 0 * * *');
  const [description, setDescription] = useState('');
  const [copied, setCopied] = useState(false);

  const buildCronExpression = (cfg: CronConfig): string => {
    switch (cfg.frequency) {
      case 'minute':
        return '* * * * *';
      case 'hourly':
        return `${cfg.minute} * * * *`;
      case 'daily':
        return `${cfg.minute} ${cfg.hour} * * *`;
      case 'weekly':
        return `${cfg.minute} ${cfg.hour} * * ${cfg.dayOfWeek}`;
      case 'monthly':
        return `${cfg.minute} ${cfg.hour} ${cfg.dayOfMonth} * *`;
      case 'custom':
        return `${cfg.minute} ${cfg.hour} ${cfg.dayOfMonth} * ${cfg.dayOfWeek}`;
      default:
        return '* * * * *';
    }
  };

  const describeCronExpression = (cfg: CronConfig): string => {
    const dayName = DAYS_OF_WEEK.find(d => d.value === cfg.dayOfWeek)?.label || cfg.dayOfWeek;
    const timeStr = `${cfg.hour.padStart(2, '0')}:${cfg.minute.padStart(2, '0')}`;

    switch (cfg.frequency) {
      case 'minute':
        return 'Runs every minute';
      case 'hourly':
        return `Runs at minute ${cfg.minute} of every hour`;
      case 'daily':
        return `Runs every day at ${timeStr}`;
      case 'weekly':
        return `Runs every ${dayName} at ${timeStr}`;
      case 'monthly':
        return `Runs on day ${cfg.dayOfMonth} of every month at ${timeStr}`;
      case 'custom':
        if (cfg.dayOfWeek !== '*' && cfg.dayOfMonth !== '*') {
          return `Runs on day ${cfg.dayOfMonth} AND ${dayName} at ${timeStr}`;
        } else if (cfg.dayOfWeek !== '*') {
          return `Runs every ${dayName} at ${timeStr}`;
        } else if (cfg.dayOfMonth !== '*') {
          return `Runs on day ${cfg.dayOfMonth} of every month at ${timeStr}`;
        } else {
          return `Runs every day at ${timeStr}`;
        }
      default:
        return 'Invalid configuration';
    }
  };

  useEffect(() => {
    const expression = buildCronExpression(config);
    const desc = describeCronExpression(config);
    setCronExpression(expression);
    setDescription(desc);
  }, [config]);

  const handleFrequencyChange = (frequency: FrequencyType) => {
    const newConfig: CronConfig = {
      frequency,
      minute: '0',
      hour: '0',
      dayOfMonth: '*',
      dayOfWeek: '*'
    };

    if (frequency === 'weekly') {
      newConfig.dayOfWeek = '1';
    } else if (frequency === 'monthly') {
      newConfig.dayOfMonth = '1';
    }

    setConfig(newConfig);
  };

  const handleLoadPreset = (expression: string) => {
    const parts = expression.split(' ');
    if (parts.length === 5) {
      const [minute, hour, dayOfMonth, , dayOfWeek] = parts;

      let frequency: FrequencyType = 'custom';
      if (minute === '*' && hour === '*' && dayOfMonth === '*' && dayOfWeek === '*') {
        frequency = 'minute';
      } else if (hour === '*' && dayOfMonth === '*' && dayOfWeek === '*') {
        frequency = 'hourly';
      } else if (dayOfMonth === '*' && dayOfWeek === '*') {
        frequency = 'daily';
      } else if (dayOfMonth === '*' && dayOfWeek !== '*') {
        frequency = 'weekly';
      } else if (dayOfMonth !== '*' && dayOfWeek === '*') {
        frequency = 'monthly';
      }

      setConfig({
        frequency,
        minute,
        hour,
        dayOfMonth,
        dayOfWeek
      });
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cronExpression);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setConfig({
      frequency: 'daily',
      minute: '0',
      hour: '0',
      dayOfMonth: '*',
      dayOfWeek: '*'
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md p-6 md:p-8">
      <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Cron Expression Builder
          </h1>
          <p className="text-gray-600 mb-4">
            Build cron expressions visually with a simple interface and get clear human-readable schedule descriptions for recurring tasks.
          </p>
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-blue-900 flex-wrap">
              <span className="font-medium">Runs in your browser</span>
              <span className="text-blue-700">•</span>
              <span>No signup required</span>
              <span className="text-blue-700">•</span>
              <span>Standard 5-field cron format</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Build Expression</h2>

            <div className="space-y-4">
              <div>
                <Label htmlFor="frequency" className="text-sm font-semibold text-gray-900 mb-2 block">
                  Frequency
                </Label>
                <Select value={config.frequency} onValueChange={(v) => handleFrequencyChange(v as FrequencyType)}>
                  <SelectTrigger id="frequency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minute">Every Minute</SelectItem>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(config.frequency === 'hourly' || config.frequency === 'daily' || config.frequency === 'weekly' || config.frequency === 'monthly' || config.frequency === 'custom') && (
                <div>
                  <Label htmlFor="minute" className="text-sm font-semibold text-gray-900 mb-2 block">
                    Minute (0-59)
                  </Label>
                  <Select value={config.minute} onValueChange={(v) => setConfig({ ...config, minute: v })}>
                    <SelectTrigger id="minute">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {[...Array(60)].map((_, i) => (
                        <SelectItem key={i} value={i.toString()}>
                          {i.toString().padStart(2, '0')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {(config.frequency === 'daily' || config.frequency === 'weekly' || config.frequency === 'monthly' || config.frequency === 'custom') && (
                <div>
                  <Label htmlFor="hour" className="text-sm font-semibold text-gray-900 mb-2 block">
                    Hour (0-23)
                  </Label>
                  <Select value={config.hour} onValueChange={(v) => setConfig({ ...config, hour: v })}>
                    <SelectTrigger id="hour">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {[...Array(24)].map((_, i) => (
                        <SelectItem key={i} value={i.toString()}>
                          {i.toString().padStart(2, '0')}:00
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {(config.frequency === 'weekly' || (config.frequency === 'custom' && config.dayOfWeek !== '*')) && (
                <div>
                  <Label htmlFor="dayOfWeek" className="text-sm font-semibold text-gray-900 mb-2 block">
                    Day of Week
                  </Label>
                  <Select value={config.dayOfWeek} onValueChange={(v) => setConfig({ ...config, dayOfWeek: v })}>
                    <SelectTrigger id="dayOfWeek">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {config.frequency === 'custom' && (
                        <SelectItem value="*">Any day</SelectItem>
                      )}
                      {DAYS_OF_WEEK.map(day => (
                        <SelectItem key={day.value} value={day.value}>
                          {day.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {(config.frequency === 'monthly' || (config.frequency === 'custom' && config.dayOfMonth !== '*')) && (
                <div>
                  <Label htmlFor="dayOfMonth" className="text-sm font-semibold text-gray-900 mb-2 block">
                    Day of Month (1-31)
                  </Label>
                  <Select value={config.dayOfMonth} onValueChange={(v) => setConfig({ ...config, dayOfMonth: v })}>
                    <SelectTrigger id="dayOfMonth">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {config.frequency === 'custom' && (
                        <SelectItem value="*">Any day</SelectItem>
                      )}
                      {[...Array(31)].map((_, i) => (
                        <SelectItem key={i + 1} value={(i + 1).toString()}>
                          {i + 1}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <Button onClick={handleClear} variant="outline" className="w-full">
                Reset
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Result</h2>

            <Card className="mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Cron Expression
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <code className="font-mono text-lg font-semibold text-gray-900">
                    {cronExpression}
                  </code>
                  <Button
                    onClick={handleCopy}
                    variant="ghost"
                    size="sm"
                    className="ml-2"
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Human-Readable Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Field Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-gray-600">Minute:</span>
                    <code className="font-mono text-gray-900">{cronExpression.split(' ')[0]}</code>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-gray-600">Hour:</span>
                    <code className="font-mono text-gray-900">{cronExpression.split(' ')[1]}</code>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-gray-600">Day of Month:</span>
                    <code className="font-mono text-gray-900">{cronExpression.split(' ')[2]}</code>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-gray-600">Month:</span>
                    <code className="font-mono text-gray-900">{cronExpression.split(' ')[3]}</code>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-gray-600">Day of Week:</span>
                    <code className="font-mono text-gray-900">{cronExpression.split(' ')[4]}</code>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Common Presets</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleLoadPreset(preset.expression)}
                className="text-left p-4 rounded-lg border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-1">
                  <span className="font-semibold text-gray-900 text-sm">{preset.label}</span>
                  <Badge variant="outline" className="text-xs font-mono">
                    {preset.expression}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">{preset.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What are Cron Expressions?
          </h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Cron expressions are strings used to schedule recurring tasks in Unix-based systems, task schedulers, CI/CD pipelines, and automation tools. A standard cron expression consists of five fields separated by spaces: minute (0-59), hour (0-23), day of month (1-31), month (1-12), and day of week (0-6, where 0 is Sunday).
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Each field can contain specific values, ranges, lists, or special characters. An asterisk (*) means any value, a comma separates multiple values, a hyphen defines a range, and a slash specifies step values. For example, "0 5 * * *" runs at 5:00 AM every day, "30 9 * * 1" runs at 9:30 AM every Monday, and "*/15 * * * *" runs every 15 minutes.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This Cron Expression Builder simplifies the process of creating valid cron schedules by providing a visual interface with dropdowns and presets. Instead of memorizing syntax rules, you can select your desired frequency and timing, then copy the generated expression directly into your cron configuration, GitHub Actions workflow, Jenkins job, or any other system that uses standard 5-field cron syntax.
            </p>
          </div>
        </div>

    </div>
  );
}
