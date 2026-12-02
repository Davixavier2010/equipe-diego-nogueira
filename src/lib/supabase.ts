import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-ref') &&
    !supabaseAnonKey.includes('your-publishable-anon-key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface TrialLead {
  full_name: string;
  whatsapp: string;
  experience_level: 'iniciante' | 'intermediario' | 'competidor';
  preferred_shift: 'manha' | 'tarde' | 'noite';
  goal?: string;
}

export async function submitTrialLead(lead: TrialLead): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    // Graceful fallback when Supabase env vars are not yet configured locally
    return { ok: true };
  }

  const { error } = await supabase.from('trial_leads').insert([
    {
      full_name: lead.full_name.trim(),
      whatsapp: lead.whatsapp.trim(),
      experience_level: lead.experience_level,
      preferred_shift: lead.preferred_shift,
      goal: lead.goal?.trim() || null,
    },
  ]);

  if (error) {
    return { ok: false, error: 'Não foi possível registrar seu agendamento. Tente pelo WhatsApp.' };
  }

  return { ok: true };
}
