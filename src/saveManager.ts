import { supabase, type User } from './supabase';

export class SaveManager {
  private user: User | null = null;
  public onUserChanged: (user: User | null) => void = () => {};

  constructor() {
    if (!supabase) {
      console.warn("Supabase not configured. Running in local-only mode.");
      return;
    }

    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      this.user = session?.user ?? null;
      this.onUserChanged(this.user);
    });

    // Listen for auth changes
    supabase.auth.onAuthStateChange((_event, session) => {
      this.user = session?.user ?? null;
      this.onUserChanged(this.user);
    });
  }

  async login() {
    if (!supabase) {
      alert("SSO Login requires Supabase configuration in src/supabase.ts");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
    if (error) console.error("Login failed:", error.message);
  }

  async saveProgress(highestLevel: number) {
    // Local fallback is always active
    localStorage.setItem('anonymous_highest_level', highestLevel.toString());

    if (!supabase || !this.user) return;
    
    const { error } = await supabase
      .from('profiles')
      .upsert({ 
        id: this.user.id, 
        highest_level: highestLevel,
        updated_at: new Date()
      });

    if (error) console.error("Save failed:", error.message);
  }

  async loadProgress(): Promise<number> {
    const localProgress = parseInt(localStorage.getItem('anonymous_highest_level') || '0');

    if (!supabase || !this.user) return localProgress;
    
    const { data, error } = await supabase
      .from('profiles')
      .select('highest_level')
      .eq('id', this.user.id)
      .single();

    if (error) {
      console.error("Load failed:", error.message);
      return localProgress;
    }
    
    const cloudProgress = data?.highest_level ?? 0;
    return Math.max(localProgress, cloudProgress);
  }
}
