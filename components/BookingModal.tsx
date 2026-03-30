'use client'

import * as React from 'react'
import contactInfo from '@/app/contactInfo'
import { Calendar } from '@/components/ui/calendar'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
    Calendar as CalendarIcon,
    Clock,
    User,
    CheckCircle2,
    ChevronRight,
    ArrowLeft,
    Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'

interface BookingModalProps {
    isOpen: boolean
    onClose: () => void
}

type Step = 'date' | 'time' | 'details' | 'success'

const TIME_SLOTS = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM'
]

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
    const [step, setStep] = React.useState<Step>('date')
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date())
    const [selectedTime, setSelectedTime] = React.useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = React.useState(false)

    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        description: ''
    })

    // Reset state when closing
    React.useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setStep('date')
                setSelectedDate(new Date())
                setSelectedTime(null)
                setFormData({ name: '', email: '', description: '' })
            }, 300)
        }
    }, [isOpen])

    const handleNextStep = () => {
        if (step === 'date') setStep('time')
        else if (step === 'time') setStep('details')
    }

    const handleBackStep = () => {
        if (step === 'time') setStep('date')
        else if (step === 'details') setStep('time')
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        setIsSubmitting(false)
        setStep('success')
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[540px] p-0 overflow-hidden !rounded-[2px] border border-[#0A0A0F]/[0.08] shadow-2xl bg-[#FAFAF8]">
                <div className="flex flex-col h-full bg-[#FAFAF8]">
                    {/* Progress Header */}
                    <div className="px-8 py-6 bg-white border-b border-[#0A0A0F]/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "w-8 h-8 rounded-[2px] flex items-center justify-center text-xs font-bold transition-all",
                                step === 'date' ? "bg-[#FF6B35] text-white" : "bg-[#FF6B35]/10 text-[#FF6B35]"
                            )}>1</div>
                            <div className={cn(
                                "w-8 h-8 rounded-[2px] flex items-center justify-center text-xs font-bold transition-all",
                                step === 'time' ? "bg-[#FF6B35] text-white" : "bg-[#FF6B35]/10 text-[#FF6B35]"
                            )}>2</div>
                            <div className={cn(
                                "w-8 h-8 rounded-[2px] flex items-center justify-center text-xs font-bold transition-all",
                                step === 'details' ? "bg-[#FF6B35] text-white" : "bg-[#FF6B35]/10 text-[#FF6B35]"
                            )}>3</div>
                        </div>
                        {step !== 'date' && step !== 'success' && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleBackStep}
                                className="text-[#0A0A0F]/50 hover:text-[#0A0A0F]"
                            >
                                <ArrowLeft size={16} className="mr-2" /> Back
                            </Button>
                        )}
                    </div>

                    <div className="p-8">
                        {step === 'date' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <DialogHeader className="mb-6">
                                    <DialogTitle className="text-[36px] tracking-[-0.04em] font-[800] font-syne text-[#0A0A0F] leading-[1.1]">Pick a Date</DialogTitle>
                                    <DialogDescription className="font-['DM_Sans',sans-serif] font-[300] text-[#0A0A0F]/50 text-[15px]">
                                        Select a convenient day for our discovery call.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="bg-white rounded-[2px] border border-[#0A0A0F]/[0.08] p-6 shadow-sm">
                                    <Calendar
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={setSelectedDate}
                                        className="rounded-[2px] border-none p-0"
                                        disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                                    />
                                </div>
                                <Button
                                    className="w-full mt-6 bg-[#FF6B35] hover:bg-[#FF8C5E] text-[#FAFAF8] rounded-[4px] h-[48px] font-syne text-[13px] font-bold tracking-[0.08em] uppercase transition-all hover:translate-y-[-1px] shadow-none"
                                    disabled={!selectedDate}
                                    onClick={handleNextStep}
                                >
                                    Continue to Time <ChevronRight size={18} className="ml-2" />
                                </Button>
                            </div>
                        )}

                        {step === 'time' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <DialogHeader className="mb-6">
                                    <DialogTitle className="text-[36px] tracking-[-0.04em] font-[800] font-syne text-[#0A0A0F] leading-[1.1]">Select Time</DialogTitle>
                                    <DialogDescription className="font-['DM_Sans',sans-serif] font-[300] text-[#0A0A0F]/50 text-[15px]">
                                        Available slots for {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : ''}
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-2 gap-4 mt-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {TIME_SLOTS.map((time) => (
                                        <Button
                                            key={time}
                                            variant={selectedTime === time ? "default" : "outline"}
                                            className={cn(
                                                "h-12 rounded-[4px] font-medium transition-all border-[#0A0A0F]/10",
                                                selectedTime === time
                                                    ? "bg-[#FF6B35] text-white border-[#FF6B35]"
                                                    : "hover:border-[#FF6B35] hover:bg-[#FF6B35]/10 text-[#0A0A0F]/80 bg-white"
                                            )}
                                            onClick={() => setSelectedTime(time)}
                                        >
                                            <Clock size={16} className="mr-2 opacity-50" />
                                            {time}
                                        </Button>
                                    ))}
                                </div>
                                <Button
                                    className="w-full mt-6 bg-[#FF6B35] hover:bg-[#FF8C5E] text-[#FAFAF8] rounded-[4px] h-[48px] font-syne text-[13px] font-bold tracking-[0.08em] uppercase transition-all hover:translate-y-[-1px] shadow-none"
                                    disabled={!selectedTime}
                                    onClick={handleNextStep}
                                >
                                    Enter Details <ChevronRight size={18} className="ml-2" />
                                </Button>
                            </div>
                        )}

                        {step === 'details' && (
                            <form onSubmit={handleSubmit} className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <DialogHeader className="mb-6">
                                    <DialogTitle className="text-[36px] tracking-[-0.04em] font-[800] font-syne text-[#0A0A0F] leading-[1.1]">Final Details</DialogTitle>
                                    <DialogDescription className="font-['DM_Sans',sans-serif] font-[300] text-[#0A0A0F]/50 text-[15px]">
                                        Tell us a bit about your project.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-[#0A0A0F]/40 font-[500] text-[10px] tracking-[0.14em] uppercase block mb-2">Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-[18px] top-[18px] size-[15px] text-[#0A0A0F]/40" />
                                            <Input
                                                id="name"
                                                placeholder="John Doe"
                                                className="pl-10 h-[52px] px-[18px] bg-[#0A0A0F]/[0.03] border-[#0A0A0F]/10 rounded-[2px] font-['DM_Sans',sans-serif] font-light text-[#0A0A0F] focus:border-[#FF6B35] focus:bg-[#FF6B35]/[0.03] focus:ring-[#FF6B35]"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-[#0A0A0F]/40 font-[500] text-[10px] tracking-[0.14em] uppercase block mb-2">Company Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="john@company.com"
                                            className="h-[52px] px-[18px] bg-[#0A0A0F]/[0.03] border-[#0A0A0F]/10 rounded-[2px] font-['DM_Sans',sans-serif] font-light text-[#0A0A0F] focus:border-[#FF6B35] focus:bg-[#FF6B35]/[0.03] focus:ring-[#FF6B35]"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="desc" className="text-[#0A0A0F]/40 font-[500] text-[10px] tracking-[0.14em] uppercase block mb-2">Project Briefly</Label>
                                        <Textarea
                                            id="desc"
                                            placeholder="What are you looking to build?"
                                            className="min-h-[120px] p-[18px] bg-[#0A0A0F]/[0.03] border-[#0A0A0F]/10 rounded-[2px] font-['DM_Sans',sans-serif] font-light text-[#0A0A0F] focus:border-[#FF6B35] focus:bg-[#FF6B35]/[0.03] focus:ring-[#FF6B35] resize-none"
                                            required
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full mt-6 bg-[#FF6B35] hover:bg-[#FF8C5E] text-[#FAFAF8] rounded-[4px] h-[48px] font-syne text-[13px] font-bold tracking-[0.08em] uppercase transition-all hover:translate-y-[-1px] shadow-none"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking...</>
                                    ) : (
                                        <>Confirm Booking <CheckCircle2 size={18} className="ml-2" /></>
                                    )}
                                </Button>
                            </form>
                        )}

                        {step === 'success' && (
                            <div className="py-8 text-center animate-in zoom-in duration-500">
                                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-[2px] flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 size={40} />
                                </div>
                                <DialogTitle className="text-[44px] tracking-[-0.04em] font-[800] font-syne text-[#0A0A0F] mb-3">You're Booked!</DialogTitle>
                                <p className="font-['DM_Sans',sans-serif] font-[300] text-[#0A0A0F]/50 text-[15px] max-w-[300px] mx-auto mb-8">
                                    We've sent a calendar invitation to <span className="text-[#FF6B35] font-bold">{formData.email}</span>. See you on {selectedTime}!
                                </p>
                                <Button
                                    variant="outline"
                                    className="w-full border-[#0A0A0F]/10 text-[#0A0A0F]/60 rounded-[4px] h-12 font-bold hover:bg-white"
                                    onClick={onClose}
                                >
                                    Close Window
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="px-8 py-6 bg-white border-t border-[#0A0A0F]/5">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#0A0A0F]/40 font-['DM_Sans',sans-serif] font-light uppercase tracking-widest">
                            <span>{contactInfo.companyNameShort} Booking</span>
                            <span>🔒 Encrypted</span>
                        </div>
                    </div>
                </div>
            </DialogContent>

            <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(10, 10, 15, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(10, 10, 15, 0.2);
        }
      `}</style>
        </Dialog>
    )
}
