export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      ai_insights: {
        Row: {
          content: string
          for_date: string | null
          generated_at: string | null
          id: number
          is_cached: boolean | null
          kind: string
          metadata: Json | null
          user_id: string
        }
        Insert: {
          content: string
          for_date?: string | null
          generated_at?: string | null
          id?: number
          is_cached?: boolean | null
          kind: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          content?: string
          for_date?: string | null
          generated_at?: string | null
          id?: number
          is_cached?: boolean | null
          kind?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      biohack_entries: {
        Row: {
          created_at: string | null
          duration_min: number | null
          entry_date: string
          id: number
          notes: string | null
          perceived_effect: number | null
          protocol_id: number
          user_id: string
        }
        Insert: {
          created_at?: string | null
          duration_min?: number | null
          entry_date: string
          id?: number
          notes?: string | null
          perceived_effect?: number | null
          protocol_id: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          duration_min?: number | null
          entry_date?: string
          id?: number
          notes?: string | null
          perceived_effect?: number | null
          protocol_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "biohack_entries_protocol_id_fkey"
            columns: ["protocol_id"]
            isOneToOne: false
            referencedRelation: "biohack_protocols"
            referencedColumns: ["id"]
          },
        ]
      }
      biohack_protocols: {
        Row: {
          created_at: string | null
          description: string | null
          id: number
          is_active: boolean | null
          name: string
          type: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: number
          is_active?: boolean | null
          name: string
          type?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: number
          is_active?: boolean | null
          name?: string
          type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      biometric_readings: {
        Row: {
          hrv_ms: number | null
          id: number
          metadata: Json | null
          recorded_at: string
          resting_hr_bpm: number | null
          source: string
          synced_at: string | null
          user_id: string
        }
        Insert: {
          hrv_ms?: number | null
          id?: number
          metadata?: Json | null
          recorded_at: string
          resting_hr_bpm?: number | null
          source?: string
          synced_at?: string | null
          user_id: string
        }
        Update: {
          hrv_ms?: number | null
          id?: number
          metadata?: Json | null
          recorded_at?: string
          resting_hr_bpm?: number | null
          source?: string
          synced_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      body_composition_measurements: {
        Row: {
          body_fat_pct: number | null
          created_at: string | null
          hip_cm: number | null
          id: number
          lean_mass_kg: number | null
          measurement_date: string
          neck_cm: number | null
          notes: string | null
          user_id: string
          waist_cm: number | null
          weight_kg: number
        }
        Insert: {
          body_fat_pct?: number | null
          created_at?: string | null
          hip_cm?: number | null
          id?: number
          lean_mass_kg?: number | null
          measurement_date: string
          neck_cm?: number | null
          notes?: string | null
          user_id: string
          waist_cm?: number | null
          weight_kg: number
        }
        Update: {
          body_fat_pct?: number | null
          created_at?: string | null
          hip_cm?: number | null
          id?: number
          lean_mass_kg?: number | null
          measurement_date?: string
          neck_cm?: number | null
          notes?: string | null
          user_id?: string
          waist_cm?: number | null
          weight_kg?: number
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          created_at: string | null
          id: number
          is_active: boolean | null
          platform: string
          token: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: number
          is_active?: boolean | null
          platform: string
          token: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: number
          is_active?: boolean | null
          platform?: string
          token?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      exercises: {
        Row: {
          created_at: string | null
          description: string | null
          equipment: string | null
          id: number
          is_global: boolean | null
          muscle_group: string | null
          name: string
          video_url: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          equipment?: string | null
          id?: number
          is_global?: boolean | null
          muscle_group?: string | null
          name: string
          video_url?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          equipment?: string | null
          id?: number
          is_global?: boolean | null
          muscle_group?: string | null
          name?: string
          video_url?: string | null
        }
        Relationships: []
      }
      goal_adjustments: {
        Row: {
          adjustment_pct: number | null
          created_at: string | null
          goal_id: number
          id: number
          new_value: number | null
          previous_value: number | null
          reason: string | null
          signal_type: string | null
        }
        Insert: {
          adjustment_pct?: number | null
          created_at?: string | null
          goal_id: number
          id?: number
          new_value?: number | null
          previous_value?: number | null
          reason?: string | null
          signal_type?: string | null
        }
        Update: {
          adjustment_pct?: number | null
          created_at?: string | null
          goal_id?: number
          id?: number
          new_value?: number | null
          previous_value?: number | null
          reason?: string | null
          signal_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goal_adjustments_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
        ]
      }
      goal_completions: {
        Row: {
          completed_at: string | null
          goal_id: number
          id: number
          period_key: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          goal_id: number
          id?: number
          period_key: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          goal_id?: number
          id?: number
          period_key?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_completions_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goals"
            referencedColumns: ["id"]
          },
        ]
      }
      goals: {
        Row: {
          best_streak: number | null
          created_at: string | null
          current_streak: number | null
          current_value: number | null
          description: string | null
          domain: string
          id: number
          is_active: boolean | null
          last_completed_period: string | null
          period: string | null
          target_type: string | null
          target_value: number | null
          title: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          best_streak?: number | null
          created_at?: string | null
          current_streak?: number | null
          current_value?: number | null
          description?: string | null
          domain: string
          id?: number
          is_active?: boolean | null
          last_completed_period?: string | null
          period?: string | null
          target_type?: string | null
          target_value?: number | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          best_streak?: number | null
          created_at?: string | null
          current_streak?: number | null
          current_value?: number | null
          description?: string | null
          domain?: string
          id?: number
          is_active?: boolean | null
          last_completed_period?: string | null
          period?: string | null
          target_type?: string | null
          target_value?: number | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notifications_log: {
        Row: {
          body: string | null
          cooldown_hours: number | null
          deep_link: string | null
          id: number
          sent_at: string | null
          title: string | null
          trigger_type: string
          user_id: string
        }
        Insert: {
          body?: string | null
          cooldown_hours?: number | null
          deep_link?: string | null
          id?: number
          sent_at?: string | null
          title?: string | null
          trigger_type: string
          user_id: string
        }
        Update: {
          body?: string | null
          cooldown_hours?: number | null
          deep_link?: string | null
          id?: number
          sent_at?: string | null
          title?: string | null
          trigger_type?: string
          user_id?: string
        }
        Relationships: []
      }
      nutrition_logs: {
        Row: {
          barcode: string | null
          caffeine_mg: number | null
          calories_kcal: number | null
          carbs_g: number | null
          description: string | null
          fat_g: number | null
          fiber_g: number | null
          id: number
          log_date: string
          logged_at: string | null
          meal_type: string | null
          protein_g: number | null
          sodium_mg: number | null
          source: string | null
          sugar_g: number | null
          user_id: string
          water_ml: number | null
        }
        Insert: {
          barcode?: string | null
          caffeine_mg?: number | null
          calories_kcal?: number | null
          carbs_g?: number | null
          description?: string | null
          fat_g?: number | null
          fiber_g?: number | null
          id?: number
          log_date: string
          logged_at?: string | null
          meal_type?: string | null
          protein_g?: number | null
          sodium_mg?: number | null
          source?: string | null
          sugar_g?: number | null
          user_id: string
          water_ml?: number | null
        }
        Update: {
          barcode?: string | null
          caffeine_mg?: number | null
          calories_kcal?: number | null
          carbs_g?: number | null
          description?: string | null
          fat_g?: number | null
          fiber_g?: number | null
          id?: number
          log_date?: string
          logged_at?: string | null
          meal_type?: string | null
          protein_g?: number | null
          sodium_mg?: number | null
          source?: string | null
          sugar_g?: number | null
          user_id?: string
          water_ml?: number | null
        }
        Relationships: []
      }
      predictions: {
        Row: {
          actual_value: number | null
          confidence_level: number | null
          confidence_lower: number | null
          confidence_upper: number | null
          generated_at: string | null
          id: number
          metadata: Json | null
          predicted_value: number | null
          prediction_date: string
          prediction_type: string
          user_id: string
          was_accurate: boolean | null
        }
        Insert: {
          actual_value?: number | null
          confidence_level?: number | null
          confidence_lower?: number | null
          confidence_upper?: number | null
          generated_at?: string | null
          id?: number
          metadata?: Json | null
          predicted_value?: number | null
          prediction_date: string
          prediction_type: string
          user_id: string
          was_accurate?: boolean | null
        }
        Update: {
          actual_value?: number | null
          confidence_level?: number | null
          confidence_lower?: number | null
          confidence_upper?: number | null
          generated_at?: string | null
          id?: number
          metadata?: Json | null
          predicted_value?: number | null
          prediction_date?: string
          prediction_type?: string
          user_id?: string
          was_accurate?: boolean | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          dob: string | null
          height_cm: number | null
          id: string
          name: string
          primary_objective: string | null
          sex: string | null
          units: string | null
          updated_at: string | null
          weight_kg: number | null
        }
        Insert: {
          created_at?: string | null
          dob?: string | null
          height_cm?: number | null
          id: string
          name: string
          primary_objective?: string | null
          sex?: string | null
          units?: string | null
          updated_at?: string | null
          weight_kg?: number | null
        }
        Update: {
          created_at?: string | null
          dob?: string | null
          height_cm?: number | null
          id?: string
          name?: string
          primary_objective?: string | null
          sex?: string | null
          units?: string | null
          updated_at?: string | null
          weight_kg?: number | null
        }
        Relationships: []
      }
      recovery_scores: {
        Row: {
          anomaly_detail: string | null
          anomaly_detected: boolean | null
          confidence: number | null
          created_at: string | null
          hrv_baseline: number | null
          hrv_weight: number | null
          id: number
          readiness_score: number
          recovery_band: string | null
          rhr_baseline: number | null
          rhr_weight: number | null
          score_date: string
          sleep_weight: number | null
          user_id: string
        }
        Insert: {
          anomaly_detail?: string | null
          anomaly_detected?: boolean | null
          confidence?: number | null
          created_at?: string | null
          hrv_baseline?: number | null
          hrv_weight?: number | null
          id?: number
          readiness_score: number
          recovery_band?: string | null
          rhr_baseline?: number | null
          rhr_weight?: number | null
          score_date: string
          sleep_weight?: number | null
          user_id: string
        }
        Update: {
          anomaly_detail?: string | null
          anomaly_detected?: boolean | null
          confidence?: number | null
          created_at?: string | null
          hrv_baseline?: number | null
          hrv_weight?: number | null
          id?: number
          readiness_score?: number
          recovery_band?: string | null
          rhr_baseline?: number | null
          rhr_weight?: number | null
          score_date?: string
          sleep_weight?: number | null
          user_id?: string
        }
        Relationships: []
      }
      runs: {
        Row: {
          avg_heart_rate_bpm: number | null
          avg_pace_sec_per_km: number | null
          calories_kcal: number | null
          completed_at: string | null
          distance_m: number | null
          duration_sec: number | null
          id: number
          is_completed: boolean | null
          max_heart_rate_bpm: number | null
          notes: string | null
          route_points: Json | null
          run_date: string
          started_at: string | null
          user_id: string
        }
        Insert: {
          avg_heart_rate_bpm?: number | null
          avg_pace_sec_per_km?: number | null
          calories_kcal?: number | null
          completed_at?: string | null
          distance_m?: number | null
          duration_sec?: number | null
          id?: number
          is_completed?: boolean | null
          max_heart_rate_bpm?: number | null
          notes?: string | null
          route_points?: Json | null
          run_date: string
          started_at?: string | null
          user_id: string
        }
        Update: {
          avg_heart_rate_bpm?: number | null
          avg_pace_sec_per_km?: number | null
          calories_kcal?: number | null
          completed_at?: string | null
          distance_m?: number | null
          duration_sec?: number | null
          id?: number
          is_completed?: boolean | null
          max_heart_rate_bpm?: number | null
          notes?: string | null
          route_points?: Json | null
          run_date?: string
          started_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sets: {
        Row: {
          id: number
          is_completed: boolean | null
          reps: number | null
          rest_timer_sec: number | null
          rpe: number | null
          set_number: number
          weight_kg: number | null
          workout_exercise_id: number
        }
        Insert: {
          id?: number
          is_completed?: boolean | null
          reps?: number | null
          rest_timer_sec?: number | null
          rpe?: number | null
          set_number: number
          weight_kg?: number | null
          workout_exercise_id: number
        }
        Update: {
          id?: number
          is_completed?: boolean | null
          reps?: number | null
          rest_timer_sec?: number | null
          rpe?: number | null
          set_number?: number
          weight_kg?: number | null
          workout_exercise_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "sets_workout_exercise_id_fkey"
            columns: ["workout_exercise_id"]
            isOneToOne: false
            referencedRelation: "workout_exercises"
            referencedColumns: ["id"]
          },
        ]
      }
      sleep_sessions: {
        Row: {
          awake_min: number | null
          deep_sleep_min: number | null
          duration_min: number
          id: number
          light_sleep_min: number | null
          rem_sleep_min: number | null
          sleep_date: string
          sleep_score: number | null
          source: string | null
          synced_at: string | null
          user_id: string
        }
        Insert: {
          awake_min?: number | null
          deep_sleep_min?: number | null
          duration_min: number
          id?: number
          light_sleep_min?: number | null
          rem_sleep_min?: number | null
          sleep_date: string
          sleep_score?: number | null
          source?: string | null
          synced_at?: string | null
          user_id: string
        }
        Update: {
          awake_min?: number | null
          deep_sleep_min?: number | null
          duration_min?: number
          id?: number
          light_sleep_min?: number | null
          rem_sleep_min?: number | null
          sleep_date?: string
          sleep_score?: number | null
          source?: string | null
          synced_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      strain_sessions: {
        Row: {
          cardiovascular_strain: number | null
          created_at: string | null
          heart_rate_zones: Json | null
          id: number
          muscular_strain: number | null
          nervous_system_fatigue: number | null
          session_date: string
          source_id: number | null
          source_type: string | null
          total_strain: number | null
          user_id: string
        }
        Insert: {
          cardiovascular_strain?: number | null
          created_at?: string | null
          heart_rate_zones?: Json | null
          id?: number
          muscular_strain?: number | null
          nervous_system_fatigue?: number | null
          session_date: string
          source_id?: number | null
          source_type?: string | null
          total_strain?: number | null
          user_id: string
        }
        Update: {
          cardiovascular_strain?: number | null
          created_at?: string | null
          heart_rate_zones?: Json | null
          id?: number
          muscular_strain?: number | null
          nervous_system_fatigue?: number | null
          session_date?: string
          source_id?: number | null
          source_type?: string | null
          total_strain?: number | null
          user_id?: string
        }
        Relationships: []
      }
      workout_exercises: {
        Row: {
          exercise_id: number
          id: number
          notes: string | null
          sort_order: number
          workout_id: number
        }
        Insert: {
          exercise_id: number
          id?: number
          notes?: string | null
          sort_order?: number
          workout_id: number
        }
        Update: {
          exercise_id?: number
          id?: number
          notes?: string | null
          sort_order?: number
          workout_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "workout_exercises_workout_id_fkey"
            columns: ["workout_id"]
            isOneToOne: false
            referencedRelation: "workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      workout_template_exercises: {
        Row: {
          default_reps: number | null
          default_rpe: number | null
          default_sets_count: number | null
          default_weight_kg: number | null
          exercise_id: number
          id: number
          rest_timer_sec: number | null
          sort_order: number
          template_id: number
        }
        Insert: {
          default_reps?: number | null
          default_rpe?: number | null
          default_sets_count?: number | null
          default_weight_kg?: number | null
          exercise_id: number
          id?: number
          rest_timer_sec?: number | null
          sort_order?: number
          template_id: number
        }
        Update: {
          default_reps?: number | null
          default_rpe?: number | null
          default_sets_count?: number | null
          default_weight_kg?: number | null
          exercise_id?: number
          id?: number
          rest_timer_sec?: number | null
          sort_order?: number
          template_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "workout_template_exercises_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "workout_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      workout_templates: {
        Row: {
          created_at: string | null
          description: string | null
          id: number
          is_active: boolean | null
          name: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: number
          is_active?: boolean | null
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: number
          is_active?: boolean | null
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      workouts: {
        Row: {
          completed_at: string | null
          duration_min: number | null
          id: number
          is_completed: boolean | null
          notes: string | null
          started_at: string | null
          template_id: number | null
          total_volume_kg: number | null
          user_id: string
          workout_date: string
        }
        Insert: {
          completed_at?: string | null
          duration_min?: number | null
          id?: number
          is_completed?: boolean | null
          notes?: string | null
          started_at?: string | null
          template_id?: number | null
          total_volume_kg?: number | null
          user_id: string
          workout_date: string
        }
        Update: {
          completed_at?: string | null
          duration_min?: number | null
          id?: number
          is_completed?: boolean | null
          notes?: string | null
          started_at?: string | null
          template_id?: number | null
          total_volume_kg?: number | null
          user_id?: string
          workout_date?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
