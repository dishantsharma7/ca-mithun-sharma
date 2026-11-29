import { useEffect, useState } from 'react'
import { firm } from '../data/site'

type OfficeStatus = {
  open: boolean
  label: string
  detail: string
}

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

const OPEN = firm.hours.openMinutes
const CLOSE = firm.hours.closeMinutes

function istNow(date: Date): { day: number; minutes: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
  const parts = formatter.formatToParts(date)
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '0'
  return {
    day: WEEKDAY_INDEX[get('weekday')] ?? 0,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

function officeStatus(date: Date = new Date()): OfficeStatus {
  const { day, minutes } = istNow(date)
  const isWorkingDay = day >= 1 && day <= 6

  if (isWorkingDay && minutes >= OPEN && minutes < CLOSE) {
    return { open: true, label: 'Open now', detail: 'Closes today at 6:30 pm' }
  }
  if (isWorkingDay && minutes < OPEN) {
    return { open: false, label: 'Closed now', detail: 'Opens today at 10:00 am' }
  }
  if (day === 6 || day === 0) {
    return { open: false, label: 'Closed now', detail: 'Opens Monday at 10:00 am' }
  }
  return { open: false, label: 'Closed now', detail: 'Opens tomorrow at 10:00 am' }
}

/** Office open/closed state, refreshed every minute. */
export function useOfficeStatus(): OfficeStatus {
  const [status, setStatus] = useState<OfficeStatus>(() => officeStatus())

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(officeStatus()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return status
}
