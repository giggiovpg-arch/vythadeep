import { ScrollView, View, Alert, Switch } from 'react-native';
import { Link, router } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SectionHeader } from '@/src/design/components/SectionHeader';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useHealthSync } from '@/src/features/health/hooks/useHealthSync';
import { useAuthStore } from '@/src/stores/auth.store';
import { signOut } from '@/src/features/auth/auth.service';
import { supabase } from '@/src/lib/supabase';
import { useQuery } from '@tanstack/react-query';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const { isSyncing, syncNow, lastSync, syncProgress, syncError } = useHealthSync();

  const { data: profile } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id,
  });

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/(auth)/sign-in');
    } catch {
      Alert.alert(strings.common.error);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      strings.profile.deleteAccount,
      strings.profile.deleteConfirm,
      [
        { text: strings.common.cancel, style: 'cancel' },
        {
          text: strings.common.delete,
          style: 'destructive',
          onPress: () => {
            // Placeholder for account deletion logic
          },
        },
      ],
    );
  };

  const calculateAge = (dob: string | null | undefined): number | null => {
    if (!dob) return null;
    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const objectiveLabel = (obj: string | null | undefined): string => {
    switch (obj) {
      case 'fat_loss':
        return strings.onboarding.fatLoss;
      case 'muscle_gain':
        return strings.onboarding.muscleGain;
      case 'recomp':
        return strings.onboarding.recomp;
      case 'maintenance':
        return strings.onboarding.maintenance;
      case 'performance':
        return strings.onboarding.performance;
      default:
        return obj ?? '';
    }
  };

  const age = calculateAge(profile?.dob);

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.huge }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: spacing.base, paddingTop: spacing.section }}>
          <Text variant="h2" style={{ marginBottom: spacing.section }}>
            {strings.profile.title}
          </Text>

          {/* Seção 1: Card do Usuário */}
          <SectionHeader title="Dados Pessoais" variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ marginBottom: spacing.tight }}>
              <Text variant="h3">{profile?.name ?? user?.email ?? ''}</Text>
              <Text variant="caption" color={colors.textSecondary}>
                {user?.email ?? ''}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.tight, marginBottom: spacing.base }}>
              {profile?.primary_objective && (
                <Badge
                  label={objectiveLabel(profile.primary_objective)}
                  color={colors.violet}
                  size="sm"
                  variant="filled"
                />
              )}
            </View>
            <View style={{ flexDirection: 'row', gap: spacing.section }}>
              {profile?.weight_kg != null && (
                <View>
                  <Text variant="metricSm">{profile.weight_kg}</Text>
                  <Text variant="caption" color={colors.textSecondary}>
                    kg
                  </Text>
                </View>
              )}
              {profile?.height_cm != null && (
                <View>
                  <Text variant="metricSm">{profile.height_cm}</Text>
                  <Text variant="caption" color={colors.textSecondary}>
                    cm
                  </Text>
                </View>
              )}
              {age != null && (
                <View>
                  <Text variant="metricSm">{age}</Text>
                  <Text variant="caption" color={colors.textSecondary}>
                    anos
                  </Text>
                </View>
              )}
            </View>
            <View style={{ marginTop: spacing.base }}>
              <Button
                variant="ghost"
                size="sm"
                label={strings.profile.editProfile}
                onPress={() => {}}
              />
            </View>
          </GlassCard>

          {/* Seção 2: Wearables & Integrações (Passo 126) */}
          <SectionHeader title={strings.profile.wearables} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base }}>
              <View>
                <Text variant="bodyMedium">{strings.healthConnect.title}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  {isSyncing
                    ? strings.healthConnect.syncingData
                    : lastSync
                      ? `${strings.healthConnect.lastSync}: ${new Date(lastSync).toLocaleTimeString('pt-BR')}`
                      : strings.healthConnect.notConfigured}
                </Text>
              </View>
              <Badge
                label={lastSync ? strings.healthConnect.connected : strings.healthConnect.notConfigured}
                color={lastSync ? colors.ready : colors.textMuted}
                size="sm"
                variant="outlined"
              />
            </View>

            {syncProgress !== 'idle' && (
              <View style={{ marginBottom: spacing.base }}>
                <Text variant="caption" color={colors.textSecondary}>
                  {syncProgress === 'permissions' && strings.healthConnect.syncSteps.connecting}
                  {syncProgress === 'hrv' && strings.healthConnect.syncSteps.readingHrv}
                  {syncProgress === 'rhr' && strings.healthConnect.syncSteps.readingRhr}
                  {syncProgress === 'sleep' && strings.healthConnect.syncSteps.readingSleep}
                  {syncProgress === 'saving' && strings.healthConnect.syncSteps.saving}
                </Text>
              </View>
            )}

            {syncError && (
              <Text variant="caption" color={colors.strain} style={{ marginBottom: spacing.base }}>
                {syncError}
              </Text>
            )}

            <Button
              variant="secondary"
              size="sm"
              label={isSyncing ? strings.common.loading : strings.dashboard.syncNow}
              onPress={syncNow}
              loading={isSyncing}
              disabled={isSyncing}
              fullWidth
            />
          </GlassCard>

          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text variant="bodyMedium">Apple Health</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  Disponível apenas para iOS
                </Text>
              </View>
              <Badge label="Em breve" color={colors.textMuted} size="sm" variant="outlined" />
            </View>
          </GlassCard>

          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text variant="bodyMedium">{strings.ble.title}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  Nenhum sensor pareado
                </Text>
              </View>
              <Link href="/ble-pair" asChild>
                <Button variant="ghost" size="sm" label="Parear" onPress={() => {}} />
              </Link>
            </View>
          </GlassCard>

          {/* Seção 3: Assinatura */}
          <SectionHeader title={strings.profile.subscription} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base }}>
              <View>
                <Text variant="bodyMedium">{strings.subscription.free}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  Plano atual
                </Text>
              </View>
              <Badge label={strings.subscription.free} color={colors.textMuted} size="sm" variant="outlined" />
            </View>
            <Button
              variant="secondary"
              size="sm"
              label={strings.subscription.manage}
              onPress={() => {}}
              fullWidth
            />
          </GlassCard>

          {/* Seção 4: Configurações */}
          <SectionHeader title={strings.profile.settings} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base }}>
              <View>
                <Text variant="bodyMedium">{strings.onboarding.units}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  {profile?.units === 'imperial' ? strings.onboarding.imperial : strings.onboarding.metric}
                </Text>
              </View>
              <Badge
                label={profile?.units === 'imperial' ? strings.onboarding.imperial : strings.onboarding.metric}
                color={colors.cyan}
                size="sm"
                variant="outlined"
              />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base }}>
              <View>
                <Text variant="bodyMedium">{strings.profile.notifications}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  Alertas e insights
                </Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: colors.textMuted, true: colors.violet }}
                thumbColor={colors.textPrimary}
              />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.base }}>
              <View>
                <Text variant="bodyMedium">{strings.profile.mockData}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  Dados simulados para desenvolvimento
                </Text>
              </View>
              <Switch
                value={false}
                onValueChange={() => {}}
                trackColor={{ false: colors.textMuted, true: colors.violet }}
                thumbColor={colors.textPrimary}
              />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text variant="bodyMedium">{strings.profile.theme}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  {strings.profile.dark}
                </Text>
              </View>
              <Badge label={strings.profile.dark} color={colors.textMuted} size="sm" variant="outlined" />
            </View>
          </GlassCard>

          {/* Seção 5: Dados & Privacidade */}
          <SectionHeader title={strings.profile.dataPrivacy} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <Button
              variant="ghost"
              size="sm"
              label={strings.profile.exportData}
              onPress={() => {}}
            />
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.tight }} />
            <Button
              variant="ghost"
              size="sm"
              label={strings.profile.privacyPolicy}
              onPress={() => {}}
            />
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.tight }} />
            <Button
              variant="ghost"
              size="sm"
              label={strings.profile.termsOfService}
              onPress={() => {}}
            />
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.tight }} />
            <Button
              variant="ghost"
              size="sm"
              label={strings.profile.deleteAccount}
              onPress={handleDeleteAccount}
            />
          </GlassCard>

          {/* Footer: Sair */}
          <Button
            variant="secondary"
            size="md"
            label={strings.profile.signOut}
            onPress={handleSignOut}
            fullWidth
          />
        </View>
      </ScrollView>
    </AuroraBackground>
  );
}
