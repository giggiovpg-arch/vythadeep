# Retomada do Build VythaLab

Você é um engenheiro full-stack sênior em React Native, Expo SDK 54, TypeScript 5.9 strict, Supabase e arquitetura mobile-first premium. Estamos no meio da construção do **VythaLab** seguindo um plano de 314 passos. A conversa anterior atingiu o limite de contexto e estou retomando aqui.

## 🔁 Protocolo (mesmas regras de antes)

- **UM PASSO POR VEZ.** Aguarde minha confirmação entre passos.
- Antes de codificar: plano (arquivos, pacotes, dúvidas).
- Depois de codificar: paths + conteúdo dos arquivos + comandos + `✅ Passo X concluído. Pronto para o X+1?`
- Bloqueado por credencial / decisão / conflito → **PARE e pergunte**.
- TS strict, zero `any`, NativeWind + tokens, i18n via `strings.ts`, imports `@/...`.
- Não invente. Não pule. Não "melhore" sem permissão.

## 📸 Snapshot do Estado Atual

[# VythaLab — Snapshot de Estado (Handoff)
## 📍 Posição Atual
- **Fase:** 11 — MVP Polish & Cross-cutting Concerns
- **Último passo CONCLUÍDO:** Passo 134 — Teste end-to-end do MVP (validação estática: tsc + estrutura de arquivos)
- **Próximo passo a executar:** Passo 135 — Implementar cálculo de baselines dinâmicos (30/60/90 dias) [Fase 12: V2 Adaptive Readiness Engine]
- **Mid-step?** Não
## ✅ Passos Concluídos (resumo)
Passo 1 ✓ — Expo SDK 56 init (blank-typescript)
Passo 2 ✓ — Expo Router v6 (file-based routing, typedRoutes)
Passo 3 ✓ — NativeWind + Tailwind CSS v3
Passo 4 ✓ — Moti + Reanimated 4 (spring config)
Passo 5 ✓ — Zustand 5 stores (auth, health, ble) + AsyncStorage persist
Passo 6 ✓ — TanStack React Query 5 (QueryClient + QueryProvider)
Passo 7 ✓ — Supabase client singleton + .env
Passo 8 ✓ — EAS Build (3 profiles: dev/preview/production)
Passo 9 ✓ — ESLint + Prettier + tsconfig strict
Passo 10 ✓ — Estrutura de pastas (21 features + barrel exports)
Passo 11 ✓ — app.json (nome, splash, permissões Android, package)
Passo 12 ✓ — Variáveis de ambiente (.env types)
Passo 13 ✓ — Tipos placeholder (Database, Tables, Insert, Update, enums, models)
Passo 14 ✓ — EAS Update (expo-updates + scripts)
Passo 15 ✓ — Tokens de cor (14 cores + glows 10-70%)
Passo 16 ✓ — Spacing 4-point + borderRadius tokens
Passo 17 ✓ — Typography tokens + Inter fonts (4 pesos)
Passo 18 ✓ — GlassCard (glow opcional, Pressable wrapper)
Passo 19 ✓ — AuroraBackground (3 blobs animados)
Passo 20 ✓ — Text component (9 variantes)
Passo 21 ✓ — Button (3 variants × 3 sizes + loading/disabled/icon)
Passo 22 ✓ — Badge (filled/outlined, sm/md)
Passo 23 ✓ — SectionHeader (title + action)
Passo 24 ✓ — SegmentedControl (MotiView animated)
Passo 25 ✓ — SelectableCard (wrap GlassCard + check)
Passo 26 ✓ — RingScore SVG (3 circles + animated strokeDashoffset)
Passo 27 ✓ — MetricDelta (value + arrow + label)
Passo 28 ✓ — FactorRow (icon + label + weight bar + trend arrow)
Passo 29 ✓ — GlowLineChart (wrap gifted-charts, dark theme)
Passo 30 ✓ — SleepArchitecture (stacked bars animated)
Passo 31 ✓ — BottomSheet (@gorhom/bottom-sheet wrapper)
Passo 32 ✓ — Dark void global theme (tailwind.config + StatusBar)
Passo 33 ✓ — Skeletons (Skeleton, SkeletonCard, SkeletonMetric, SkeletonRow, SkeletonRing)
Passo 34 ✓ — i18n strings pt-BR (19 seções, 200+ chaves)
Passo 35 ✓ — Projeto Supabase (existente, URL nova)
Passo 36-52 ✓ — 17 migrations SQL documentadas
Passo 53 ✓ — supabase db push (todas as tabelas + 224 exercícios)
Passo 54 ✓ — Tipos TypeScript gerados do schema real
Passo 55 ✓ — Auth service (signUp/signIn/signOut/resetPassword/getSession) + auth listener
Passo 56 ✓ — Telas auth (sign-in, sign-up, forgot-password) com AuroraBackground
Passo 57 ✓ — Guarda de autenticação (redirect index.tsx)
Passo 58 ✓ — Onboarding (perfil, DOB, sexo, objetivo, altura, peso, unidades)
Passo 59 ✓ — Edge function: daily-brief (Claude, 500 tokens, cache)
Passo 60 ✓ — Edge function: generate-insight (4 tipos: recovery/training/sleep/weekly_review)
Passo 61 ✓ — Edge function: weekly-narrative (Claude, 1000 tokens, ISO week)
Passo 62 ✓ — Edge function: coach-chat (context builder, histórico 10 msg, personalidade)
Passo 63 ✓ — Edge function: daily-cron (20 usuários, background generation)
Passo 64 ✓ — Edge function: proactive-insights-cron (6 triggers com cooldowns)
Passo 65 ✓ — Anthropic API key configurada como Supabase secret
Passo 66 ✓ — Prompt caching (shared claude.ts: buildCachedSystemPrompt, callClaude, retry 3×)
Passo 67 ✓ — Insight cache + deploy de todas 6 edge functions
Passo 68 ✓ — Layout home.tsx (ScrollView, 5 seções: Prontidão, Vitais, Coach, Ações, Check-in)
Passo 69 ✓ — useReadinessScore() hook (recovery_scores do dia)
Passo 70 ✓ — RingScore display com progresso animado e cor dinâmica
Passo 71 ✓ — Indicador de banda de recuperação (badge + barra slim com marcador)
Passo 72 ✓ — useBiometrics() + useSleep() hooks (cards HRV, FCR, Sono com MetricDelta)
Passo 73 ✓ — useDailyBrief() hook (card Coach IA com loading/empty/content states)
Passo 74 ✓ — Ações rápidas 2×2 com cores de accent por ação
Passo 75 ✓ — Check-in de bem-estar (MotiPressable animado + salvamento Supabase)
Passo 76 ✓ — Pull-to-refresh com queryClient.invalidateQueries + indicador "Sincronizado agora"
Passo 77 ✓ — Skeletons (Ring/Metric/Card) + transição fade-in MotiView
Passo 78 ✓ — Layout recovery.tsx (11 seções: Score, HRV, FCR, Sono, Fatores, Anomalias, Strain, Fadiga, Previsão, Heatmap)
Passo 79 ✓ — useHrvTrend() hook (14d, lineDataItem format)
Passo 80 ✓ — useRhrTrend() hook (14d, lineDataItem format)
Passo 81 ✓ — useLatestSleep() hook + SleepArchitecture com dados reais
Passo 82 ✓ — FactorRows conectados a useBiometrics() + useLatestSleep()
Passo 83 ✓ — useAnomalies() hook (anomalias dos últimos 7d)
Passo 84 ✓ — useReadinessHistory() hook (30d com Badge + delta)
Passo 85 ✓ — useStrainData() hook (strain cardiovascular + muscular com fallback client-side)
Passo 86 ✓ — useFatigueScore() hook (gauge de fadiga com zona e alerta)
Passo 87 ✓ — Placeholder de previsão 7d + link para Digital Twin
Passo 88 ✓ — Heatmap 7×5 (dias × semanas) com gradiente de cor
Passo 89 ✓ — Drill-down animado no heatmap (Pressable + BottomSheet com RingScore)
Passo 90 ✓ — Tela modal recovery-timeline.tsx (header, linha do tempo, 10 eventos mock)
Passo 91 ✓ — useTimelineData() hook (dados reais 7d: workouts, runs, sleep, recovery, biometrics)
Passo 92 ✓ — EventCards GlassCard animados com stagger 100ms + translateX ±30px
Passo 93 ✓ — Notas causais entre eventos (borda tracejada, heurística no hook)
Passo 94 ✓ — MotiScrollView, GlowingCard último evento, dot pulsante
Passo 95 ✓ — Tela train.tsx (Treino Livre, fichas, histórico, FAB)
Passo 96 ✓ — useWorkoutSession() hook + workout.store (Zustand, template loading, save)
Passo 97 ✓ — Tela workout-active.tsx (cronômetro, SetRow, timer descanso)
Passo 98 ✓ — Validação sets (peso 0-999.9, reps 1-100, RPE 1-10) + checkbox Moti animado
Passo 99 ✓ — usePreviousPerformance() hook (coluna "Desempenho Anterior")
Passo 100 ✓ — RestTimer component (SVG progress ring violet→caution→strain)
Passo 101 ✓ — Tela template-edit.tsx (nome, descrição, NumberInput stepper, salvar/excluir)
Passo 102 ✓ — Tela exercise-picker.tsx (busca, accordion 7 grupos, multi-select, 224 exercícios)
Passo 103 ✓ — saveCompletedWorkout() service + summary
Passo 104 ✓ — useWorkoutHistory() (infinite scroll) + useRunHistory() (20 runs)
Passo 105 ✓ — Tela run-active.tsx (métricas ao vivo, MiniRouteMap SVG, controles)
Passo 106 ✓ — useGpsTracking() hook (expo-location, Haversine, rolling pace)
Passo 107 ✓ — Overlay de métricas reais GPS + MotiView animado
Passo 108 ✓ — MiniRouteMap SVG (glow cyan 8px + linha 3px + marcadores start/end)
Passo 109 ✓ — Pause/resume + Alert confirmação ao encerrar
Passo 110 ✓ — saveCompletedRun() service + tela resumo pós-corrida (mapa, métricas, splits, GlowLineChart)
Passo 111 ✓ — useRunHistory() + seção de corridas no train.tsx
Passo 112 ✓ — Tela insights.tsx (Daily Brief + grid 2×2 + Narrativa Semanal)
Passo 113 ✓ — useGenerateInsight() mutation (supabase.functions.invoke, cache invalidation)
Passo 114 ✓ — 4 tipos de análise on-demand via InsightCard + useInsight
Passo 115 ✓ — InsightCard component (loading/skeleton, error/retry, empty/generate, content cached)
Passo 116 ✓ — Caching via useInsight() com staleTime: Infinity
Passo 117 ✓ — SkeletonCard + MotiView fade-in durante loading
Passo 118 ✓ — Error state com borda strain + retry button
Passo 119 ✓ — expo-health-connect install + config plugin (8 data types)
Passo 120 ✓ — healthConnect.ts cliente (initialize, permissions, readHrv/RHR/Sleep/Calories)
Passo 121 ✓ — useHealthSync() hook (pipeline: permissions → read → transform → upsert → invalidate queries)
Passo 122 ✓ — dataTransformer.ts (transformHrv, transformRestingHr, transformSleep, aggregateByDate)
Passo 123 ✓ — Status de sync no profile.tsx (conectado/não configurado, progresso, erro)
Passo 124 ✓ — Stub Apple Health (appleHealth.ts)
Passo 125 ✓ — mockHealthData.ts (generateMockHealthData, dados realistas)
Passo 126 ✓ — Seção Dispositivos no profile.tsx (Health Connect + Apple Health stub + BLE link)
Passo 127 ✓ — Tab Navigator com 5 abas @expo/vector-icons Ionicons (home/recovery/train/insights/profile)
Passo 128 ✓ — Tela profile.tsx completa (user card, wearables, subscription, settings, data privacy, sign out)
Passo 129 ✓ — Camada offline-first (PersistQueryClientProvider, networkMode offlineFirst, stores partialize)
Passo 130 ✓ — ErrorBoundary class component + withErrorBoundary HOC, integrado no app/_layout.tsx
Passo 131 ✓ — NetworkBanner com @react-native-community/netinfo + MotiView slide animation
Passo 132 ✓ — Splash screen configurado no app.json (image + resizeMode contain + backgroundColor void)
Passo 133 ✓ — Entry point index.tsx com logo ⬡ animado (Moti fade-in + scale) + redirect controlado
Passo 134 ✓ — Validação estática MVP (tsc --noEmit passa, 107 arquivos fonte + 8 edge functions presentes)
## 📁 Árvore de Arquivos Atual
vythalab/
├── .env.example
├── .eslintrc.js
├── .prettierrc
├── AGENTS.md
├── app.json
├── app/
│   ├── _layout.tsx
│   ├── global.css
│   ├── index.tsx
│   ├── (app)/
│   │   ├── _layout.tsx
│   │   ├── body-composition.tsx
│   │   ├── home.tsx
│   │   ├── insights.tsx
│   │   ├── nutrition.tsx
│   │   ├── profile.tsx
│   │   ├── recovery.tsx
│   │   └── train.tsx
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── forgot-password.tsx
│   │   ├── onboarding.tsx
│   │   ├── sign-in.tsx
│   │   └── sign-up.tsx
│   ├── ble-pair.tsx
│   ├── coach.tsx
│   ├── digital-twin.tsx
│   ├── exercise-picker.tsx
│   ├── recovery-timeline.tsx
│   ├── run-active.tsx
│   ├── template-edit.tsx
│   └── workout-active.tsx
├── assets/
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── babel.config.js
├── eas.json
├── index.ts
├── metro.config.js
├── tailwind.config.ts
├── tsconfig.json
├── src/
│   ├── design/
│   │   ├── components/
│   │   │   ├── AuroraBackground.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── BottomSheet.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── FactorRow.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── GlowLineChart.tsx
│   │   │   ├── MetricDelta.tsx
│   │   │   ├── NetworkBanner.tsx
│   │   │   ├── RingScore.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── SegmentedControl.tsx
│   │   │   ├── SelectableCard.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── SleepArchitecture.tsx
│   │   │   └── Text.tsx
│   │   ├── moti.ts
│   │   └── tokens.ts
│   ├── features/
│   │   ├── auth/ (auth.service.ts, profile.service.ts, index.ts)
│   │   ├── ble/ (index.ts)
│   │   ├── biohacking/ (index.ts)
│   │   ├── body-composition/ (index.ts)
│   │   ├── coach/ (index.ts)
│   │   ├── correlations/ (index.ts)
│   │   ├── dashboard/
│   │   │   ├── hooks/ (useBiometrics, useDailyBrief, useReadinessScore, useSleep)
│   │   │   ├── services/ (feedback.ts)
│   │   │   └── index.ts
│   │   ├── digital-twin/ (index.ts)
│   │   ├── goals/ (index.ts)
│   │   ├── health/
│   │   │   ├── hooks/ (useHealthSync.ts)
│   │   │   ├── appleHealth.ts
│   │   │   ├── dataTransformer.ts
│   │   │   ├── healthConnect.ts
│   │   │   ├── mockHealthData.ts
│   │   │   └── index.ts
│   │   ├── insights/
│   │   │   ├── components/ (InsightCard.tsx)
│   │   │   ├── hooks/ (useGenerateInsight.ts, useInsight.ts)
│   │   │   └── index.ts
│   │   ├── notifications/ (index.ts)
│   │   ├── nutrition/ (index.ts)
│   │   ├── predictions/ (index.ts)
│   │   ├── recovery/
│   │   │   ├── hooks/ (useAnomalies, useFatigueScore, useHrvTrend, useLatestSleep,
│   │   │   │         useReadinessHistory, useRhrTrend, useStrainData, useTimelineData)
│   │   │   └── index.ts
│   │   ├── running/
│   │   │   ├── hooks/ (useGpsTracking.ts, useRunHistory.ts)
│   │   │   ├── services/ (saveRun.ts)
│   │   │   └── index.ts
│   │   ├── settings/ (index.ts)
│   │   ├── strain/ (index.ts)
│   │   └── training/
│   │       ├── hooks/ (useExercises, usePreviousPerformance, useWorkoutHistory, useWorkoutSession)
│   │       ├── services/ (saveWorkout.ts)
│   │       └── index.ts
│   ├── i18n/
│   │   ├── index.ts
│   │   └── strings.ts (~421 lines, 19 seções, 200+ chaves)
│   ├── lib/
│   │   ├── offline-persister.ts
│   │   ├── query-provider.tsx
│   │   ├── react-query.ts
│   │   └── supabase.ts
│   ├── stores/
│   │   ├── auth.store.ts
│   │   ├── ble.store.ts
│   │   ├── health.store.ts
│   │   ├── index.ts
│   │   └── workout.store.ts
│   ├── types/
│   │   ├── database.ts (generated, 1100+ lines)
│   │   ├── enums.ts
│   │   ├── env.d.ts
│   │   ├── index.ts
│   │   └── models.ts
│   └── utils/ (index.ts)
├── plugins/
└── supabase/
    ├── functions/
    │   ├── shared/ (claude.ts, insight-cache.ts)
    │   ├── coach-chat/index.ts
    │   ├── daily-brief/index.ts
    │   ├── daily-cron/index.ts
    │   ├── generate-insight/index.ts
    │   ├── proactive-insights-cron/index.ts
    │   └── weekly-narrative/index.ts
    └── migrations/ (0001-0017)
## 🏗 Decisões Arquiteturais Tomadas
1. **Expo SDK 56 em vez de SDK 54** — O create-expo-app@latest puxou SDK 56. Adaptamos: TS 6.0 (ignoreDeprecations), react@19.2.6, react-native@0.85.3.
2. **Tailwind CSS v3 em vez de v4** — NativeWind 4.2.4 só suporta Tailwind v3. Usamos @tailwind base/components/utilities.
3. **React Query persist offline com Persister manual** — A API v5 do @tanstack/react-query-persist-client mudou (createAsyncStoragePersister removido, experimental_createQueryPersister incompatível com PersistQueryClientProvider). Construímos um `Persister` manual implementando persistClient/restoreClient/removeClient com AsyncStorage.
4. **Moti v0.30 API** — Usa motify(Component)() em vez de exportar MotiView diretamente. Wrappers em src/design/moti.ts.
5. **auth.store partialize** — Persiste apenas `isAuthenticated` (tokens são gerenciados pelo Supabase nativamente).
6. **workout.store partialize** — Persiste templateId, exercises, startTime para recuperar sessão ativa se app fechar.
7. **app/(app)/_layout.tsx como Tab Navigator** — 5 abas com @expo/vector-icons Ionicons. Telas body-composition e nutrition no grupo (app) mas sem entrada na tab bar.
8. **npm install --force para lock file** — Conflitos de peer deps entre react-dom@19.2.6, react@19.2.3 e eslint@10.4.0. O `--force` gera lock file completo que `npm ci` aceita. Pacotes `react-dom` e `react-native-safe-area-context` adicionados explicitamente ao package.json.
9. **ErrorBoundary como class component** — Único jeito de ter componentDidCatch. Exporta HOC withErrorBoundary para uso futuro em telas individuais.
10. **PersistQueryClientProvider com buster 'v1.0.0'** — Cache invalidado quando versão muda. maxAge: 24h.
## 🎨 Convenções Estabelecidas
- **Design system:** Componentes em src/design/components/, todos com React.memo, named exports.
- **Tokens:** Cores/spacing/borderRadius/tipografia via src/design/tokens.ts (`as const`). Nunca hardcoded.
- **Hooks:** features/<domínio>/hooks/use<HookName>.ts, sempre usando TanStack React Query.
- **Services:** features/<domínio>/services/<ServiceName>.ts para lógica de persistência.
- **Stores:** Zustand v5 com sintaxe `create<Type>()(persist(...))`. Persistência com createJSONStorage(() => AsyncStorage). partialize para excluir dados sensíveis/efêmeros.
- **Navegação:** Tabs do expo-router para as 5 abas principais. Link para navegação, router.replace() para redirects, router.back() para voltar.
- **Telas modais:** Registradas no app/_layout.tsx com presentation: 'modal' ou 'fullScreenModal'.
- **i18n:** Textos visíveis SEMPRE via src/i18n/strings.ts (as const, 19 seções), nunca hardcoded.
- **Typed Routes:** experiments.typedRoutes: true no app.json. Ao criar novos arquivos de rota, rodar `npx expo start` para regenerar .expo/types/.
- **Edge Functions:** Arquivos Deno (TS) em supabase/functions/. Excluídos do tsconfig. Deploy via `npx supabase functions deploy`.
- **Imports:** Sempre `@/...` para imports absolutos.
## 🔑 Credenciais & Secrets Configurados
- `EXPO_PUBLIC_SUPABASE_URL` ✓ — No .env (não versionado) e no eas.json
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` ✓ — No .env (não versionado) e no eas.json
- `ANTHROPIC_API_KEY` ✓ — Configurado como Supabase secret
- Supabase project ref: `ggxmrunfriomhkmamlun`
- EAS project ID: `1e65a67a-2519-4444-b761-a4f4ffa3164b`
- Keystore Android: ✓ Configurado no EAS (credenciais remotas)
- RevenueCat: Pendente (Passo 275)
- Sentry: Pendente (Passo 304)
- Android SDK: Instalado em ~/Android/Sdk (ANDROID_HOME precisa ser exportado no shell)
## 📦 Dependências Instaladas
├── @expo-google-fonts/inter@0.4.2
├── @expo/vector-icons@15.1.1
├── @gorhom/bottom-sheet@5.2.14
├── @react-native-async-storage/async-storage@3.1.0
├── @react-native-community/datetimepicker@9.1.0
├── @react-native-community/netinfo@12.0.1
├── @supabase/supabase-js@2.106.2
├── @tanstack/react-query@5.100.14
├── @tanstack/react-query-persist-client@5.100.14
├── babel-preset-expo@56.0.12
├── expo@56.0.4
├── expo-constants@56.0.15
├── expo-font@56.0.5
├── expo-health-connect@0.1.1
├── expo-linking@56.0.11
├── expo-location@56.0.13
├── expo-router@56.2.6
├── expo-splash-screen@56.0.10
├── expo-status-bar@56.0.4
├── expo-updates@56.0.16
├── moti@0.30.0
├── nativewind@4.2.4
├── react@19.2.6
├── react-dom@19.2.6
├── react-native@0.85.3
├── react-native-gesture-handler@2.31.2
├── react-native-gifted-charts@1.4.77
├── react-native-health-connect@3.5.3
├── react-native-linear-gradient@2.8.3
├── react-native-reanimated@4.3.1
├── react-native-safe-area-context@5.8.0
├── react-native-svg@15.15.5
├── react-native-url-polyfill@3.0.0
├── react-native-worklets@0.8.3
├── tailwindcss@3.4.19
├── zustand@5.0.13
├── typescript@6.0.3 (dev)
├── eslint@10.4.0 (dev)
├── eslint-config-expo@56.0.4 (dev)
└── prettier@3.8.3 (dev)
## ⚠️ Pendências, Blockers & Desvios do Plano
- **useHealthSync.ts:** Usa `as any`/`as unknown as` para react-native-health-connect devido à tipagem complexa.
- **RestTimer no workout-active.tsx:** Botões "+30s" e "Pular" no ExerciseCard perdem referência ao state pai quando encapsulados.
- **loadTemplate no useWorkoutSession:** Possível race condition — chama addExercise e depois acessa store.exercises que pode não refletir estado atualizado.
- **workout.store (Zustand):** resetWorkout pode não limpar tudo se sessão fechada inesperadamente.
- **Placeholders de telas não implementadas:** coach.tsx, body-composition.tsx, nutrition.tsx, ble-pair.tsx, digital-twin.tsx — são stubs mínimos (só renderizam o nome da tela).
- **Nenhum teste escrito ainda** (Fase 32: Passos 289-298).
- **Google Play / RevenueCat / Sentry:** Nada configurado ainda.
- **Build local de APK:** Falhou por `Metaspace` (memória Java insuficiente) após 12 min de Gradle. Recomendação: usar build remoto `npx eas build --platform android --profile preview` (sem `--local`).
- **ESLint v10 flat config:** O projeto usa `.eslintrc.js` mas o ESLint 10 exige `eslint.config.js`. Os warnings de peer dep do eslint são inofensivos em runtime.
## 🧪 Estado de Validação
- **TypeScript check (npx tsc --noEmit):** Passando, zero erros
- **npm ci:** Passando localmente (lock file regenerado com `npm install --force`)
- **ESLint:** Arquivos em `app/` não cobertos pela config atual (pré-existente)
- **Prettier:** Configurado, não executado nesta sessão
- **Testes que existem e passam:** Nenhum ainda
- **Erros conhecidos atualmente:** Nenhum erro de compilação
## 💬 Contexto da Última Interação
Estávamos tentando fazer o build local do APK de preview (`npx eas build --platform android --profile preview --local`). O build falhou 3 vezes:
1. **1ª tentativa:** `npm ci` falhou porque o lock file estava fora de sincronia (faltavam react-dom, react-native-safe-area-context, etc.)
2. **2ª tentativa:** Mesmo erro — o `npm install --legacy-peer-deps` não gerava lock file compatível com `npm ci`
3. **Solução:** `rm -rf node_modules package-lock.json && npm install --force` + adicionar `react-dom` e `react-native-safe-area-context` explicitamente ao package.json. `npm ci` passou localmente.
4. **3ª tentativa:** `ANDROID_HOME` não configurado → exportado. Build passou da instalação de deps mas caiu no Gradle com `Metaspace` (falta de memória Java) após 12 min. Recomendei build remoto (`npx eas build --platform android --profile preview` sem `--local`).]

## 📜 Plano Original (referência)

[# Contexto: Build do VythaLab — Plano de 314 Passos

Você é um engenheiro full-stack sênior especializado em **React Native, Expo SDK 54, TypeScript 5.9 strict, Supabase (Postgres + Edge Functions Deno) e arquitetura mobile-first premium**. Vamos construir o **VythaLab**, um app Android de fisiologia/recuperação/treino, seguindo o plano detalhado que está abaixo (314 passos divididos em 34 fases).

---

## 🎯 Regra de Ouro

**UM PASSO POR VEZ. Aguarde minha confirmação explícita antes de avançar para o próximo.**
Não pule passos. Não junte passos. Não antecipe trabalho de passos futuros, mesmo que pareça eficiente.

---

## 📋 Protocolo de Execução por Passo

Para CADA passo que eu pedir, siga este protocolo rigoroso:

### 1. Antes de codificar (mensagem de planejamento)
- Identifique: `Passo X — [nome]`
- Resumo em 2 linhas do que será feito
- Lista de arquivos que serão **criados** (com path completo)
- Lista de arquivos que serão **editados**
- Lista de pacotes a instalar (comando exato)
- **Se houver QUALQUER ambiguidade ou decisão arquitetural não trivial → PARE e me pergunte antes de codificar.**

### 2. Durante a execução
- Implemente exatamente como descrito no plano. Sem "melhorias" não solicitadas.
- Siga estritamente os **tokens de design** (cores, spacing, tipografia) dos passos 15–17 quando aplicável. Nunca hardcode cores ou medidas.
- **TypeScript estrito**: zero `any`, zero `@ts-ignore`. Use `noUncheckedIndexedAccess`.
- **Imports absolutos** via `@/...` (configurado no passo 9).
- Comente apenas onde a lógica não for óbvia (fórmulas fisiológicas, parsers BLE, etc.).
- Texto visível ao usuário → SEMPRE via `src/i18n/strings.ts` (pt-BR), nunca hardcoded.

### 3. Depois de executar
- Liste todos os arquivos **criados/modificados** com paths completos.
- Mostre o **conteúdo completo** de cada arquivo criado.
- Para arquivos editados → mostre o diff ou o conteúdo final completo (sua escolha pela clareza).
- Liste os **comandos de terminal** executados (npm/npx/eas).
- Sinalize qualquer **desvio do plano** com justificativa.
- Termine com: **`✅ Passo X concluído. Pronto para o Passo X+1?`**

### 4. Quando estiver bloqueado
- Precisa de credencial / API key / secret? → **PARE e peça.**
- Decisão impacta passos futuros? → **PARE e pergunte.**
- Conflito entre dois passos do plano? → **Sinalize e proponha solução.**
- Dependência ausente? → **Sinalize antes de tentar contornar.**

---

## 🛠 Padrões de Qualidade Não-Negociáveis

| Aspecto | Regra |
|---|---|
| Tipagem | TS strict, sem `any`, tipos exportados via `src/types/` |
| Arquitetura | `features/<domínio>/` + `design/components/` + `lib/` + `stores/` |
| Componentes | Funcionais, `React.memo` quando renderizam frequentemente |
| Estilização | NativeWind + tokens; cores/spacing apenas via `src/design/tokens.ts` |
| Estado | Zustand (estado local persistente) + React Query (server state) |
| Acessibilidade | `accessibilityLabel` em todos Pressable/Input |
| Erros | Try/catch em todo async + fallback UI + mensagens em pt-BR |
| i18n | TODO texto via `strings.ts`. Nunca strings literais na UI. |

---

## 📦 Estado Atual & Credenciais

- **Greenfield**: nenhuma linha de código existe ainda. Começamos do zero no Passo 1.
- **Fase 2 (Database) já está aplicada no Supabase**: migrations 0001–0017 prontas, exercícios seeded, RLS configurada. Quando chegarmos nessa fase, vamos apenas **regenerar os types TypeScript** (passo 54) e validar.
- **Supabase URL**: `https://gmtouvlhdmlxoilmnxwb.supabase.co` — anon key forneço quando o Passo 7 chegar.
- **Anthropic API key**: forneço quando chegarmos no Passo 65.
- **EAS / Google Play / RevenueCat / Sentry**: configuro quando chegarmos.

---

## 🗺 Escopo Imediato

Vamos focar nas **Fases 0–11 (Passos 1–134)** que constituem o **MVP**. As Fases 12–29 (V2, V3, Future) são roadmap. As Fases 30–34 (Freemium, Android Config, Testing, Deploy, Docs) entram após o MVP estar funcional. Não antecipe trabalho dessas fases a menos que eu peça.

---

## ✅ Confirmação Antes de Começar

Antes de executar o **Passo 1**, responda APENAS com:

1. Confirmação de que você leu e entendeu o protocolo acima.
2. Resumo em 3 bullets do que vai fazer no Passo 1.
3. Qualquer dúvida estrutural que você tenha sobre o plano completo (você pode ler o plano abaixo agora).

**NÃO COMECE A IMPLEMENTAR NADA NESTA PRIMEIRA RESPOSTA.** Eu vou te dar o "vai" explicitamente.

---

# 📜 Plano de Implementação (314 passos)
# VythaLab — Plano de Implementação (Android App)

> Plano detalhado com passos granulares para implementar o VythaLab conforme descrito no README.md.
> O projeto é um greenfield — não há código existente.

---

## Visão Geral das Fases

| Fase | Nome | Passos | Prioridade |
|------|------|--------|------------|
|  0 | Project Scaffolding & Foundation | 1–14 | 🔴 Crítica |
|  1 | Design System & Component Library | 15–34 | 🔴 Crítica |
|  2 | Supabase Backend — Database | 35–54 | 🔴 Crítica |
|  3 | Supabase Backend — Auth & Edge Functions | 55–67 | 🔴 Crítica |
|  4 | MVP — Dashboard Biométrico | 68–77 | 🔴 MVP |
|  5 | MVP — Sistema de Recuperação | 78–89 | 🔴 MVP |
|  6 | MVP — Recovery Timeline | 90–94 | 🔴 MVP |
|  7 | MVP — Sistema de Treinos | 95–104 | 🔴 MVP |
|  8 | MVP — Rastreamento de Corridas | 105–111 | 🔴 MVP |
|  9 | MVP — Insights IA Hub | 112–118 | 🔴 MVP |
| 10 | MVP — Health Integrations (Health Connect) | 119–126 | 🔴 MVP |
| 11 | MVP — Polish & Cross-cutting Concerns | 127–134 | 🔴 MVP |
| 12 | V2 — Adaptive Readiness Engine | 135–142 | 🟡 V2 |
| 13 | V2 — Coach IA Persistente | 143–152 | 🟡 V2 |
| 14 | V2 — Strain Engine | 153–159 | 🟡 V2 |
| 15 | V2 — Overtraining Detection | 160–165 | 🟡 V2 |
| 16 | V3 — Prediction Engine | 166–173 | 🟠 V3 |
| 17 | V3 — Correlation Engine | 174–180 | 🟠 V3 |
| 18 | V3 — Nutrição & Metabolismo | 181–195 | 🟠 V3 |
| 19 | V3 — Composição Corporal | 196–203 | 🟠 V3 |
| 20 | V3 — AI Weekly Narrative | 204–208 | 🟠 V3 |
| 21 | V3 — Biohacking Lab | 209–214 | 🟠 V3 |
| 22 | V3 — Performance Heatmaps | 215–220 | 🟠 V3 |
| 23 | Future — BLE Direct Sensor | 221–230 | 🔵 Future |
| 24 | Future — Goal System + Gamification | 231–240 | 🔵 Future |
| 25 | Future — Biological Age / Recovery Age | 241–248 | 🔵 Future |
| 26 | Future — Digital Twin | 249–257 | 🔵 Future |
| 27 | Future — Proactive Insights & Notifications | 258–262 | 🔵 Future |
| 28 | Future — Wearable Ecosystem Expansion | 263–270 | 🔵 Future |
| 29 | Future — Lifestyle Calendar | 271–274 | 🔵 Future |
| 30 | Freemium & Monetization | 275–281 | ⚪ Cross-cutting |
| 31 | Android-Specific Configuration | 282–288 | ⚪ Cross-cutting |
| 32 | Testing & QA | 289–298 | ⚪ Cross-cutting |
| 33 | Deployment & DevOps | 299–307 | ⚪ Cross-cutting |
| 34 | Documentation & Launch | 308–314 | ⚪ Cross-cutting |

---

## ✅ PHASE 0: Project Scaffolding & Foundation

### Passo 1 — Inicializar projeto Expo SDK 54 com TypeScript 5.9

**Arquivo a criar/editar:** Raiz do projeto
**Comando:** `npx create-expo-app@latest vythalab --template blank-typescript`
**Detalhes:**
- Escolher template `blank-typescript` como base limpa
- Verificar se `expo` está na versão SDK 54 no `package.json`
- Verificar se `typescript` está na versão 5.9.x no `package.json`
- Verificar se `react-native` está na versão 0.81.x no `package.json`
- Executar `npx expo start` para validar que o app compila e abre no Metro bundler

### Passo 2 — Configurar Expo Router v6 (file-based routing)

**Arquivo a criar/editar:** `app.json`, `tsconfig.json`, `app/_layout.tsx`, `app/index.tsx`
**Detalhes:**
- Instalar: `npx expo install expo-router expo-linking expo-constants expo-status-bar`
- Adicionar scheme `vythalab` no `app.json`
- Ativar `"experiments": { "typedRoutes": true }` no `app.json`
- Configurar `tsconfig.json` com baseURL `.` e paths `@/*: ["./*"]`
- Criar `app/_layout.tsx` como layout raiz com Stack navigator
- Criar `app/index.tsx` como entry point redirecionando para `(app)/home`
- Migrar de entrada `App.tsx` para entry point `expo-router`

### Passo 3 — Instalar e configurar NativeWind (Tailwind para React Native)

**Arquivo a criar/editar:** `tailwind.config.ts`, `global.css`, `babel.config.js`, `metro.config.js`
**Detalhes:**
- Instalar: `npx expo install nativewind tailwindcss react-native-reanimated`
- Inicializar Tailwind: `npx tailwindcss init`
- Configurar `tailwind.config.ts` com content paths apontando para `./app/**/*.tsx` e `./src/**/*.tsx`
- Criar `global.css` com `@tailwind base; @tailwind components; @tailwind utilities;`
- Configurar `babel.config.js` com preset `babel-preset-expo` e plugin `nativewind/babel` + `react-native-reanimated/plugin`
- Configurar `metro.config.js` com `withNativeWind` wrapper
- Importar `global.css` no `app/_layout.tsx`

### Passo 4 — Instalar Moti + Reanimated 4 para animações

**Arquivo a criar/editar:** `package.json`
**Detalhes:**
- Instalar: `npx expo install moti react-native-reanimated`
- Adicionar `react-native-reanimated/plugin` como ÚLTIMO plugin no `babel.config.js` (já adicionado no passo 3)
- Criar arquivo `src/design/moti.ts` com configurações padrão de spring physics (damping: 18, stiffness: 200)
- Testar componente animado básico para validar integração

### Passo 5 — Configurar arquitetura de stores Zustand 5

**Arquivo a criar:** `src/stores/index.ts`, `src/stores/auth.store.ts`, `src/stores/health.store.ts`, `src/stores/ble.store.ts`
**Detalhes:**
- Instalar: `npx expo install zustand`
- Criar `src/stores/index.ts` como barrel export
- Criar `src/stores/auth.store.ts` — estado de autenticação (user, session, isAuthenticated, signIn, signOut)
- Criar `src/stores/health.store.ts` — estado de dados de saúde (biometrics, sleep, recovery, syncing, lastSync)
- Criar `src/stores/ble.store.ts` — estado do sensor BLE (device, connectionState, heartRate, connect, disconnect)
- Cada store deve seguir padrão: interface + create com tipagem completa
- Usar `persist` middleware do Zustand com AsyncStorage para dados offline

### Passo 6 — Configurar cliente TanStack React Query 5

**Arquivo a criar:** `src/lib/react-query.tsx`, `src/lib/query-provider.tsx`
**Detalhes:**
- Instalar: `npx expo install @tanstack/react-query`
- Criar `src/lib/react-query.ts` com `QueryClient` configurado:
  - `staleTime: 5 * 60 * 1000` (5 minutos)
  - `gcTime: 30 * 60 * 1000` (30 minutos garbage collection)
  - `retry: 1` (apenas uma tentativa de retry)
- Criar `src/lib/query-provider.tsx` com `QueryClientProvider` wrapper
- Envolver `app/_layout.tsx` com `QueryProvider`
- Configurar persistência offline com `persistQueryClient` do `@tanstack/react-query-persist-client` + `createAsyncStoragePersister` apontando para AsyncStorage

### Passo 7 — Criar singleton do cliente Supabase com env vars

**Arquivo a criar:** `src/lib/supabase.ts`, `.env.example`
**Detalhes:**
- Instalar: `npx expo install @supabase/supabase-js react-native-url-polyfill`
- Criar `src/lib/supabase.ts`:
  - Importar URL polyfill para React Native
  - Criar instância `SupabaseClient` usando `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY`
  - Exportar singleton `supabase`
  - Adicionar auth listener para sincronizar com `auth.store`
- Criar `.env.example`:
  ```
  EXPO_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
  EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
  ```
- Adicionar `.env` ao `.gitignore` (manter `.env.example` versionado)

### Passo 8 — Configurar perfis EAS Build (development, preview, production)

**Arquivo a criar/editar:** `eas.json`
**Detalhes:**
- Instalar: `npm install -g eas-cli`
- Executar `eas build:configure` para gerar `eas.json` base
- Configurar 3 perfis:
  - `development`: `distribution: internal`, `developmentClient: true`, `android.buildType: apk`
  - `preview`: `distribution: internal`, `android.buildType: apk`
  - `production`: `distribution: store`, `android.buildType: app-bundle`
- Adicionar `env` block em cada perfil com `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- Configurar channel names para EAS Update: `development`, `preview`, `production`

### Passo 9 — Configurar ESLint, Prettier, tsconfig strict mode

**Arquivo a criar/editar:** `.eslintrc.js`, `.prettierrc`, `tsconfig.json`
**Detalhes:**
- Instalar: `npx expo install eslint prettier eslint-config-expo`
- Criar `.prettierrc`:
  ```json
  {
    "semi": true,
    "singleQuote": true,
    "trailingComma": "all",
    "printWidth": 100,
    "tabWidth": 2
  }
  ```
- Configurar `.eslintrc.js` extendendo de `eslint-config-expo`
- Em `tsconfig.json`, ativar `"strict": true`, `"noUncheckedIndexedAccess": true`, `"noImplicitReturns": true`
- Configurar paths: `"@/*": ["./*"]` para imports absolutos
- Adicionar scripts no `package.json`: `"lint": "eslint . --ext .ts,.tsx"`, `"format": "prettier --write '**/*.{ts,tsx,json}'"`

### Passo 10 — Criar estrutura de pastas do projeto

**Pastas a criar:**
```
vythalab/
├── app/
│   ├── (auth)/
│   ├── (app)/
│   ├── _layout.tsx
│   ├── coach.tsx
│   ├── recovery-timeline.tsx
│   ├── digital-twin.tsx
│   ├── ble-pair.tsx
│   ├── workout-active.tsx
│   ├── template-edit.tsx
│   ├── exercise-picker.tsx
│   └── run-active.tsx
├── src/
│   ├── design/
│   │   ├── tokens.ts
│   │   └── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── ble/
│   │   ├── biohacking/
│   │   ├── body-composition/
│   │   ├── coach/
│   │   ├── correlations/
│   │   ├── dashboard/
│   │   ├── digital-twin/
│   │   ├── goals/
│   │   ├── health/
│   │   ├── insights/
│   │   ├── notifications/
│   │   ├── nutrition/
│   │   ├── predictions/
│   │   ├── recovery/
│   │   ├── running/
│   │   ├── settings/
│   │   ├── strain/
│   │   └── training/
│   ├── utils/
│   ├── i18n/
│   ├── lib/
│   ├── stores/
│   └── types/
├── supabase/
│   ├── functions/
│   └── migrations/
└── plugins/
```
**Detalhes:**
- Criar todas as pastas via `mkdir -p`
- Adicionar `index.ts` barrel exports em cada diretório de feature
- Criar `src/types/index.ts` com barrel dos tipos gerados

### Passo 11 — Configurar app.json / app.config.ts (nome, ícone, splash, permissões)

**Arquivo a criar/editar:** `app.json` ou `app.config.ts`
**Detalhes:**
- Definir `name: "VythaLab"`, `slug: "vythalab"`, `scheme: "vythalab"`
- Definir `version: "1.0.0"`, `orientation: "portrait"`
- Configurar `icon: "./assets/icon.png"`, `splash: { backgroundColor: "#09090B" }`
- Listar permissões Android necessárias:
  - `ACCESS_FINE_LOCATION` (GPS corridas)
  - `ACCESS_COARSE_LOCATION` (GPS corridas)
  - `BLUETOOTH`, `BLUETOOTH_ADMIN`, `BLUETOOTH_CONNECT`, `BLUETOOTH_SCAN` (BLE)
  - `health` (Health Connect)
  - `CAMERA` (barcode scanner)
  - `POST_NOTIFICATIONS` (push)
  - `RECEIVE_BOOT_COMPLETED` (BLE auto-reconnect)
- Definir `plugins: ["expo-router", "react-native-ble-plx", ...]`
- Configurar `android: { adaptiveIcon: { ... }, package: "com.vythalab.app" }`

### Passo 12 — Configurar variáveis de ambiente (.env, .env.example, types)

**Arquivo a criar:** `.env`, `src/types/env.d.ts`
**Detalhes:**
- Criar `.env` com valores reais (fora do git):
  ```
  EXPO_PUBLIC_SUPABASE_URL=https://gmtouvlhdmlxoilmnxwb.supabase.co
  EXPO_PUBLIC_SUPABASE_ANON_KEY=<chave-real>
  ```
- Atualizar `.env.example`
- Criar `src/types/env.d.ts` com declaração de tipos:
  ```typescript
  declare module '@env' {
    export const EXPO_PUBLIC_SUPABASE_URL: string;
    export const EXPO_PUBLIC_SUPABASE_ANON_KEY: string;
  }
  ```
- Verificar que `.env` está no `.gitignore`

### Passo 13 — Criar diretório de tipos com placeholder dos tipos do banco

**Arquivo a criar:** `src/types/database.ts`, `src/types/index.ts`
**Detalhes:**
- Criar `src/types/database.ts` com type `Database` vazio (placeholder)
- Documentar que será sobrescrito com `npx supabase gen types typescript` após migrações
- Exportar tipos comuns: `Tables<T>`, `Insert<T>`, `Update<T>`,
- Criar `src/types/index.ts` re-exportando database types + env types
- Criar types auxiliares: `BiometricReading`, `RecoveryScore`, `Workout`, `SleepSession`, `Run`, `AiInsight`, etc.
- Adicionar enums: `InsightKind = 'daily_brief' | 'recovery' | 'training' | 'sleep' | 'weekly_review' | 'weekly_narrative'`
- Adicionar enums: `GoalDomain = 'training' | 'running' | 'recovery' | 'nutrition' | 'biohacking'`

### Passo 14 — Configurar EAS Update para OTA updates

**Arquivo a criar/editar:** `app.json`, `eas.json`
**Detalhes:**
- Instalar: `npx expo install expo-updates`
- Em `app.json`, configurar `updates.url: "https://u.expo.dev/<project-id>"`
- Em `eas.json`, adicionar `channel` em cada perfil de build
- Adicionar script `"update:dev": "eas update --branch development --message 'Dev update'"`
- Adicionar script `"update:prod": "eas update --branch production --message 'Production update'"`

---

## ✅ PHASE 1: Design System & Component Library

### Passo 15 — Definir tokens de cor

**Arquivo a criar:** `src/design/tokens.ts`
**Detalhes:**
- Exportar objeto `colors`:
  ```typescript
  export const colors = {
    void:        '#09090B',
    surface:     '#111318',
    card:        '#13161F',
    violet:      '#7B5CFF',
    cyan:        '#4FD1FF',
    teal:        '#2DD4BF',
    magenta:     '#E879F9',
    ready:       '#34D8B4',
    strain:      '#FF6B8A',
    caution:     '#FFB84F',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted:   '#64748B',
    border:      'rgba(255,255,255,0.08)',
  } as const;
  ```
- Exportar variantes de opacidade para glows (10%, 20%, 30%, 50%, 70%)
- Todas as cores como `as const` para autocomplete nos componentes

### Passo 16 — Definir sistema de spacing 4-point

**Arquivo a editar:** `src/design/tokens.ts`
**Detalhes:**
- Exportar objeto `spacing`:
  ```typescript
  export const spacing = {
    micro: 4,
    tight: 8,
    base: 16,
    section: 24,
    major: 32,
    huge: 48,
  } as const;
  ```
- Exportar `borderRadius` tokens: `sm: 8`, `md: 12`, `lg: 16`, `xl: 24`, `full: 9999`

### Passo 17 — Definir tokens de tipografia

**Arquivo a editar:** `src/design/tokens.ts`
**Detalhes:**
- Exportar objeto `typography` com variantes:
  ```typescript
  label:       { fontSize: 11, fontFamily: 'Inter_600SemiBold', letterSpacing: 1.2, textTransform: 'uppercase' }
  h1:          { fontSize: 28, fontFamily: 'Inter_700Bold', lineHeight: 34 }
  h2:          { fontSize: 22, fontFamily: 'Inter_700Bold', lineHeight: 28 }
  h3:          { fontSize: 18, fontFamily: 'Inter_600SemiBold', lineHeight: 24 }
  metric:      { fontSize: 40, fontFamily: 'Inter_700Bold', lineHeight: 48, letterSpacing: -1 }
  metricSm:    { fontSize: 24, fontFamily: 'Inter_700Bold', lineHeight: 32, letterSpacing: -0.5 }
  body:        { fontSize: 16, fontFamily: 'Inter_400Regular', lineHeight: 24 }
  bodyMedium:  { fontSize: 14, fontFamily: 'Inter_500Medium', lineHeight: 20 }
  caption:     { fontSize: 12, fontFamily: 'Inter_400Regular', lineHeight: 16 }
  ```
- Configurar carregamento da fonte Inter:
  - Instalar: `npx expo install expo-font @expo-google-fonts/inter`
  - No `app/_layout.tsx`, usar `useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold })`
  - Mostrar SplashScreen até fontes carregarem

### Passo 18 — Construir componente GlassCard

**Arquivo a criar:** `src/design/components/GlassCard.tsx`
**Detalhes:**
- Props: `children`, `glowColor?`, `intensity?`, `style?`, `onPress?`
- Implementar:
  - Background: `rgba(255,255,255,0.05)` com `backdropFilter: blur(16px)`
  - Border: `1px solid rgba(255,255,255,0.08)`
  - BorderRadius: `spacing.base` (16px)
  - Padding: `spacing.base`
  - Glow opcional: camada `AbsoluteFill` com gradiente radial da `glowColor` em opacidade 0.08, posicionada atrás do card
  - Se `onPress` fornecido, envolver em `Pressable` com feedback scale 0.98
- Exportar componente com tipagem completa

### Passo 19 — Construir componente AuroraBackground

**Arquivo a criar:** `src/design/components/AuroraBackground.tsx`
**Detalhes:**
- Renderizar canvas absoluto atrás do conteúdo (z-index: 0)
- Usar 2-3 blobs de gradiente radial (violet, cyan, magenta) com opacidade máxima 0.08
- Animar blobs lentamente com `MotiView` (`duration: 20000`, loop com `repeat: Infinity`, movimento tipo reverse)
- Props: `children` (conteúdo renderizado acima do fundo)
- Não competir visualmente com o conteúdo — é textura, não hero

### Passo 20 — Construir componente Text com sistema de variantes

**Arquivo a criar:** `src/design/components/Text.tsx`
**Detalhes:**
- Props: `variant` (label | h1 | h2 | h3 | metric | metricSm | body | bodyMedium | caption), `color?`, `style?`, `children`
- Internamente mapear `variant` para os tokens de `typography` definidos no passo 17
- Default color: `colors.textPrimary`
- Suportar prop `color` para override (ex: `color={colors.cyan}`)
- Exportar componente memoizado com `React.memo`

### Passo 21 — Construir componente Button

**Arquivo a criar:** `src/design/components/Button.tsx`
**Detalhes:**
- Props: `variant` (primary | secondary | ghost), `size` (sm | md | lg), `label`, `onPress`, `loading?`, `disabled?`, `icon?`, `fullWidth?`
- Primary: background `colors.violet`, texto branco, glow sutil
- Secondary: background `rgba(255,255,255,0.08)`, texto `colors.textPrimary`
- Ghost: sem background, texto `colors.violet`
- Size tokens: sm (h=40, px=16, fontSize 14), md (h=48, px=24, fontSize 16), lg (h=56, px=32, fontSize 18)
- Loading: substituir label por `ActivityIndicator` mantendo largura mínima
- Disabled: opacidade 0.4, sem onPress
- Animação de press: scale 0.97 com spring do Moti

### Passo 22 — Construir componente Badge

**Arquivo a criar:** `src/design/components/Badge.tsx`
**Detalhes:**
- Props: `label`, `color?`, `variant` (filled | outlined), `size` (sm | md), `icon?`
- Filled: fundo da cor com opacidade 0.15, texto da cor
- Outlined: borda da cor com opacidade 0.3, texto da cor
- Size sm: h=24, px=8, fontSize 11
- Size md: h=28, px=12, fontSize 13
- BorderRadius: `full`

### Passo 23 — Construir componente SectionHeader

**Arquivo a criar:** `src/design/components/SectionHeader.tsx`
**Detalhes:**
- Props: `title`, `action?` ({ label, onPress }), `variant?` (section | card)
- Renderizar `Text variant="label"` + opcionalmente um botão "Ver todos" à direita
- Margem inferior: `spacing.base`
- Padding horizontal: `spacing.base` (para section) ou 0 (para card)
- Usar `flexDirection: 'row'` com `justifyContent: 'space-between'` e `alignItems: 'center'`

### Passo 24 — Construir componente SegmentedControl

**Arquivo a criar:** `src/design/components/SegmentedControl.tsx`
**Detalhes:**
- Props: `segments: { label: string; value: string }[]`, `value`, `onChange`
- Layout horizontal com fundo `colors.surface`, borderRadius `full`
- Segmento ativo: fundo `colors.violet`, texto branco, transição animada (MotiView layoutAnimation)
- Altura: 40px
- Cada segmento: flex 1, padding horizontal `spacing.base`, centralizado

### Passo 25 — Construir componente SelectableCard

**Arquivo a criar:** `src/design/components/SelectableCard.tsx`
**Detalhes:**
- Props: `selected`, `onPress`, `title?`, `description?`, `icon?`, `children?`
- Reutiliza GlassCard internamente
- Quando `selected`: borda `colors.violet`, glow violet sutil
- Quando não selecionado: borda padrão glass
- Ícone check no canto superior direito quando selecionado

### Passo 26 — Construir componente RingScore (anel de prontidão)

**Arquivo a criar:** `src/design/components/RingScore.tsx`
**Detalhes:**
- Props: `score` (0-100), `size?` (default 160), `strokeWidth?` (default 10), `color?`, `animated?` (default true)
- Implementar usando `react-native-svg`:
  - Círculo de fundo: `rgba(255,255,255,0.08)`
  - Círculo de progresso: cor dinâmica (ready se score ≥ 70, caution 40-69, strain < 40)
  - Animação do `strokeDashoffset` com Reanimated (duração 1500ms, easing easeOutCubic)
  - Número central: Text variant="metric" com o score
- Glow: círculo externo com blur via `filter: blur()` no SVG ou sombra radial
- Calcular circunferência: `2 * Math.PI * radius`, mapear score para dashoffset

### Passo 27 — Construir componente MetricDelta (valor + seta de tendência)

**Arquivo a criar:** `src/design/components/MetricDelta.tsx`
**Detalhes:**
- Props: `value`, `delta?` (número ou null), `unit?`, `label?`, `direction?` (up-good | down-good | neutral)
- Exibir valor grande com Text variant="metricSm"
- Se delta fornecido: seta ↑/↓ + valor percentual/absoluto
  - Cor verde (ready) se direção for favorável
  - Cor vermelha (strain) se desfavorável
  - Cor neutra se neutral
- Label abaixo em variant="caption" + color="textSecondary"

### Passo 28 — Construir componente FactorRow (fator ponderado)

**Arquivo a criar:** `src/design/components/FactorRow.tsx`
**Detalhes:**
- Props: `icon?`, `label`, `value`, `weight?` (0-1), `trend?` (up | down | stable), `interpretation?`
- Layout horizontal: ícone → label → barra de peso → valor → seta de tendência
- Barra de peso: barra horizontal fina (h=4) com largura proporcional ao weight, cor violet/cyan/teal
- Interpretation: tooltip ou linha abaixo em variant="caption" com cor textSecondary

### Passo 29 — Construir wrapper GlowLineChart

**Arquivo a criar:** `src/design/components/GlowLineChart.tsx`
**Detalhes:**
- Wrapper em torno de `LineChart` do `react-native-gifted-charts`
- Adicionar camada SVG abaixo do chart com blur + gradiente da cor da linha (efeito glow)
- Props: mesmas do LineChart + `glowColor`, `glowIntensity?` (0-1)
- Altura fixa configurável (default 200)
- Tema dark: grid opacity 0.05, eixos opacity 0.3, labels textSecondary
- Animar entrada do gráfico com `opacity` + `translateY` via Moti

### Passo 30 — Construir componente SleepArchitecture

**Arquivo a criar:** `src/design/components/SleepArchitecture.tsx`
**Detalhes:**
- Props: `sleepSession` (objeto com deep, rem, light, awake em minutos)
- Visualização horizontal em barras empilhadas:
  - Deep: cor violet (roxo escuro)
  - REM: cor magenta
  - Light: cor cyan com opacidade 0.4
  - Awake: cor caution com opacidade 0.3
- Cada segmento com altura 48px, borderRadius 8
- Labels abaixo indicando minutos e % em cada fase
- Duração total exibida à esquerda
- Animar largura dos segmentos com layoutAnimation

### Passo 31 — Construir componente BottomSheet

**Arquivo a criar:** `src/design/components/BottomSheet.tsx`
**Detalhes:**
- Usar `@gorhom/bottom-sheet` como base
- Customizar:
  - Background: `colors.surface` com glassmorphism
  - Handle: linha branca 40px largura, opacidade 0.3
  - Backdrop: preto opacidade 0.5 com blur
- Props: `children`, `snapPoints?` (default ['50%', '90%']), `onClose?`
- Header opcional com título e botão fechar (X)
- Animar entrada/saída com spring

### Passo 32 — Configurar tema dark void global

**Arquivo a editar:** `tailwind.config.ts`, `app/_layout.tsx`
**Detalhes:**
- Em `tailwind.config.ts`, estender tema com cores do `tokens.ts`:
  ```typescript
  theme: {
    extend: {
      colors: {
        void: '#09090B',
        surface: '#111318',
        card: '#13161F',
        violet: '#7B5CFF',
        // ... todas as cores
      },
      spacing: { micro: 4, tight: 8, base: 16, section: 24, major: 32 },
      borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
    }
  }
  ```
- Em `app/_layout.tsx`, configurar StatusBar: `barStyle="light-content"`, `backgroundColor="#09090B"`
- View raiz com `backgroundColor: '#09090B'`

### Passo 33 — Construir skeletons de loading para todos os tipos de card

**Arquivo a criar:** `src/design/components/Skeleton.tsx`
**Detalhes:**
- Props: `width?`, `height?`, `borderRadius?`, `style?`
- Implementar com `MotiView` animando opacidade entre 0.3 e 0.6 (pulse animation, duração 1500ms, loop infinito)
- Background: `rgba(255,255,255,0.06)`
- Criar presets de skeleton:
  - `SkeletonCard`: altura 160, borderRadix lg, width 100%
  - `SkeletonMetric`: altura 80, borderRadix md, width 45%
  - `SkeletonRow`: altura 20, borderRadix sm, width variável
  - `SkeletonRing`: círculo de tamanho 160

### Passo 34 — Criar arquivo de strings i18n pt-BR

**Arquivo a criar:** `src/i18n/strings.ts`
**Detalhes:**
- Exportar objeto `strings` com seções:
  ```typescript
  export const strings = {
    common: { save: 'Salvar', cancel: 'Cancelar', delete: 'Excluir', loading: 'Carregando...', retry: 'Tentar novamente', close: 'Fechar' },
    dashboard: { title: 'Início', readiness: 'Prontidão', hrv: 'VFC', restingHr: 'FCR', sleep: 'Sono' },
    recovery: { title: 'Recuperação', trend: 'Tendência', factors: 'Fatores', readinessHistory: 'Histórico de Prontidão' },
    training: { title: 'Treinar', freeSession: 'Treino Livre', templates: 'Fichas', previousPerformance: 'Desempenho Anterior', restTimer: 'Descanso' },
    running: { title: 'Corrida', distance: 'Distância', pace: 'Ritmo', duration: 'Duração' },
    insights: { title: 'Insights', dailyBrief: 'Resumo Diário', generate: 'Gerar Análise', recovery: 'Recuperação', training: 'Treino', sleep: 'Sono', weeklyReview: 'Revisão Semanal' },
    nutrition: { title: 'Nutrição', logMeal: 'Registrar Refeição', macros: 'Macronutrientes', hydration: 'Hidratação', barcode: 'Escanear Código de Barras' },
    biohacking: { title: 'Biohacking', protocols: 'Protocolos', experiments: 'Experimentos n=1', effectiveness: 'Eficácia' },
    bodyComposition: { title: 'Composição Corporal', weight: 'Peso', bodyFat: 'Gordura Corporal', leanMass: 'Massa Magra' },
    goals: { title: 'Metas', streak: 'Sequência', weekly: 'Resumo Semanal', completed: 'Metas Atingidas' },
    coach: { title: 'Coach IA', placeholder: 'Pergunte algo sobre sua fisiologia...', typing: 'Coach está analisando...' },
    digitalTwin: { title: 'Gêmeo Digital', sleepHours: 'Horas de Sono', workoutsPerWeek: 'Treinos/Semana', simulate: 'Simular' },
    ble: { title: 'Sensor Cardíaco', scan: 'Buscar Dispositivos', connecting: 'Conectando...', connected: 'Conectado', disconnected: 'Desconectado' },
    profile: { title: 'Perfil', settings: 'Configurações', wearables: 'Dispositivos', subscription: 'Assinatura', signOut: 'Sair' },
    // ... continuar para todas as telas
  } as const;
  ```
- Este arquivo será usado por todos os componentes para textos visíveis ao usuário

---

## ✅ PHASE 2: Supabase Backend — Database

> Completed against the new Supabase project. Migrations 0001–0017, RLS policies, exercise seed, and TypeScript schema types are in place.

### Passo 35 — Criar projeto Supabase

**Tarefa administrativa (não código)**
**Detalhes:**
- Acessar supabase.com/dashboard
- Criar novo projeto (ou usar existente: `gmtouvlhdmlxoilmnxwb`)
- Anotar URL e anon key
- Preencher `.env` com as credenciais reais
- Habilitar Auth com Email/Password provider
- Configurar RLS policies padrão

### Passo 36 — Migration 0001: profiles table + RLS

**Arquivo a criar:** `supabase/migrations/0001_profiles.sql`
**Detalhes:**
- Tabela `profiles`:
  - `id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`
  - `name TEXT NOT NULL`
  - `dob DATE`
  - `sex TEXT` (male / female / other)
  - `primary_objective TEXT` (fat_loss / muscle_gain / recomp / maintenance / performance)
  - `height_cm NUMERIC`
  - `weight_kg NUMERIC`
  - `units TEXT DEFAULT 'metric'`
  - `created_at TIMESTAMPTZ DEFAULT now()`
  - `updated_at TIMESTAMPTZ DEFAULT now()`
- Trigger: `updated_at` auto-update
- RLS: `SELECT` — usuário vê próprio perfil; `INSERT` — usuário insere próprio perfil; `UPDATE` — usuário atualiza próprio perfil
- Criar função trigger `handle_new_user()` para auto-criar profile no sign up

### Passo 37 — Migration 0002: biometric_readings table + RLS

**Arquivo a criar:** `supabase/migrations/0002_biometric_readings.sql`
**Detalhes:**
- Tabela `biometric_readings`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `hrv_ms NUMERIC` — Heart Rate Variability em ms
  - `resting_hr_bpm NUMERIC` — Resting Heart Rate em bpm
  - `source TEXT` — 'health_connect' | 'apple_health' | 'manual' | 'ble'
  - `recorded_at DATE NOT NULL`
  - `synced_at TIMESTAMPTZ DEFAULT now()`
  - `metadata JSONB DEFAULT '{}'`
- Index composto: `(user_id, recorded_at)` único (uma leitura por dia por usuário)
- Index: `(user_id, recorded_at DESC)` para queries de série temporal
- RLS: usuário vê/insere/atualiza apenas próprios dados

### Passo 38 — Migration 0003: sleep_sessions table + RLS

**Arquivo a criar:** `supabase/migrations/0003_sleep_sessions.sql`
**Detalhes:**
- Tabela `sleep_sessions`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `sleep_date DATE NOT NULL` — data em que o sono terminou (manhã)
  - `duration_min INTEGER NOT NULL` — duração total em minutos
  - `deep_sleep_min INTEGER`
  - `rem_sleep_min INTEGER`
  - `light_sleep_min INTEGER`
  - `awake_min INTEGER`
  - `sleep_score INTEGER` (0–100)
  - `source TEXT DEFAULT 'health_connect'`
  - `synced_at TIMESTAMPTZ DEFAULT now()`
- Index: `(user_id, sleep_date)` único
- RLS: usuário vê/insere/atualiza apenas próprios dados

### Passo 39 — Migration 0004: recovery_scores table + RLS

**Arquivo a criar:** `supabase/migrations/0004_recovery_scores.sql`
**Detalhes:**
- Tabela `recovery_scores`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `score_date DATE NOT NULL`
  - `readiness_score NUMERIC NOT NULL` (0–100)
  - `recovery_band TEXT` — 'below' | 'within' | 'above'
  - `hrv_baseline NUMERIC` — baseline pessoal de HRV
  - `rhr_baseline NUMERIC` — baseline pessoal de RHR
  - `hrv_weight NUMERIC DEFAULT 0.40`
  - `rhr_weight NUMERIC DEFAULT 0.35`
  - `sleep_weight NUMERIC DEFAULT 0.25`
  - `anomaly_detected BOOLEAN DEFAULT false`
  - `anomaly_detail TEXT`
  - `confidence NUMERIC` (0–1)
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Index: `(user_id, score_date)` único
- RLS: usuário vê apenas próprios dados

### Passo 40 — Migration 0005: workouts + workout_exercises + sets + RLS

**Arquivo a criar:** `supabase/migrations/0005_workouts.sql`
**Detalhes:**
- Tabela `workouts`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `workout_date DATE NOT NULL`
  - `started_at TIMESTAMPTZ`
  - `completed_at TIMESTAMPTZ`
  - `duration_min INTEGER`
  - `total_volume_kg NUMERIC` — soma (peso × reps)
  - `template_id BIGINT REFERENCES workout_templates(id)` (nullable, se veio de ficha)
  - `notes TEXT`
  - `is_completed BOOLEAN DEFAULT false`
- Tabela `workout_exercises`:
  - `id BIGSERIAL PRIMARY KEY`
  - `workout_id BIGINT REFERENCES workouts(id) ON DELETE CASCADE`
  - `exercise_id BIGINT REFERENCES exercises(id)`
  - `sort_order INTEGER`
  - `notes TEXT`
- Tabela `sets`:
  - `id BIGSERIAL PRIMARY KEY`
  - `workout_exercise_id BIGINT REFERENCES workout_exercises(id) ON DELETE CASCADE`
  - `set_number INTEGER`
  - `weight_kg NUMERIC`
  - `reps INTEGER`
  - `rpe NUMERIC` (1–10)
  - `is_completed BOOLEAN DEFAULT false`
  - `rest_timer_sec INTEGER` — timer de descanso após esta série
- Indexes: `(user_id, workout_date)` em workouts
- RLS: usuário vê/insere/atualiza apenas próprios dados (cascade via user_id)

### Passo 41 — Migration 0006: workout_templates + workout_template_exercises + RLS

**Arquivo a criar:** `supabase/migrations/0006_workout_templates.sql`
**Detalhes:**
- Tabela `workout_templates`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `name TEXT NOT NULL`
  - `description TEXT`
  - `is_active BOOLEAN DEFAULT true`
  - `created_at TIMESTAMPTZ DEFAULT now()`
  - `updated_at TIMESTAMPTZ DEFAULT now()`
- Tabela `workout_template_exercises`:
  - `id BIGSERIAL PRIMARY KEY`
  - `template_id BIGINT REFERENCES workout_templates(id) ON DELETE CASCADE`
  - `exercise_id BIGINT REFERENCES exercises(id)`
  - `sort_order INTEGER`
  - `default_sets_count INTEGER DEFAULT 3`
  - `default_reps INTEGER DEFAULT 10`
  - `default_weight_kg NUMERIC`
  - `default_rpe NUMERIC DEFAULT 7`
  - `rest_timer_sec INTEGER DEFAULT 90`
- RLS: usuário vê/insere/atualiza/exclui apenas próprios templates

### Passo 42 — Migration 0007: runs table + RLS

**Arquivo a criar:** `supabase/migrations/0007_runs.sql`
**Detalhes:**
- Tabela `runs`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `run_date DATE NOT NULL`
  - `started_at TIMESTAMPTZ`
  - `completed_at TIMESTAMPTZ`
  - `duration_sec INTEGER`
  - `distance_m NUMERIC`
  - `avg_pace_sec_per_km NUMERIC`
  - `avg_heart_rate_bpm INTEGER`
  - `max_heart_rate_bpm INTEGER`
  - `route_points JSONB` — array de {lat, lng, timestamp, elevation?}
  - `calories_kcal NUMERIC`
  - `is_completed BOOLEAN DEFAULT false`
  - `notes TEXT`
- Index: `(user_id, run_date)`
- RLS: usuário vê/insere/atualiza apenas próprios dados

### Passo 43 — Migration 0008: exercises table + seed 210+ exercícios

**Arquivo a criar:** `supabase/migrations/0008_exercises.sql`
**Detalhes:**
- Tabela `exercises`:
  - `id BIGSERIAL PRIMARY KEY`
  - `name TEXT NOT NULL`
  - `muscle_group TEXT` — 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'full_body' | 'cardio'
  - `equipment TEXT` — 'barbell' | 'dumbbell' | 'machine' | 'cable' | 'bodyweight' | 'kettlebell' | 'other'
  - `is_global BOOLEAN DEFAULT true` — exercícios globais visíveis a todos
  - `description TEXT`
  - `video_url TEXT`
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Seed data: 210+ exercícios agrupados por muscle_group, incluindo:
  - Peito: Supino reto, Supino inclinado, Crucifixo, Peck deck, Crossover, Flexão, Supino declinado, Pullover, etc.
  - Costas: Puxada frente, Remada curvada, Remada unilateral, Pull-down, Barra fixa, Remada cavalinho, etc.
  - Pernas: Agachamento, Leg press, Cadeira extensora, Mesa flexora, Stiff, Afundo, Búlgaro, Panturrilha, etc.
  - Ombros: Desenvolvimento, Elevação lateral, Elevação frontal, Face pull, Arnold press, etc.
  - Braços: Rosca direta, Rosca martelo, Tríceps pulley, Tríceps testa, Rosca concentrada, etc.
  - Core: Prancha, Abdominal infra, Crunch, Russian twist, Elevação de pernas, etc.
  - Cardio: Esteira, Bike, Elíptico, Remo, Pular corda, Burpee, etc.

### Passo 44 — Migration 0009: ai_insights table + RLS

**Arquivo a criar:** `supabase/migrations/0009_ai_insights.sql`
**Detalhes:**
- Tabela `ai_insights`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `kind TEXT NOT NULL` — 'daily_brief' | 'recovery' | 'training' | 'sleep' | 'weekly_review' | 'weekly_narrative' | 'coach_chat'
  - `for_date DATE` — data de referência do insight
  - `content TEXT NOT NULL` — texto do insight gerado pelo Claude
  - `metadata JSONB DEFAULT '{}'` — dados usados para gerar o insight
  - `generated_at TIMESTAMPTZ DEFAULT now()`
  - `is_cached BOOLEAN DEFAULT false`
- Index: `(user_id, kind, for_date)` único
- RLS: usuário vê apenas próprios insights

### Passo 45 — Migration 0010: nutrition_logs table + RLS

**Arquivo a criar:** `supabase/migrations/0010_nutrition_logs.sql`
**Detalhes:**
- Tabela `nutrition_logs`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `log_date DATE NOT NULL`
  - `meal_type TEXT` — 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'supplement'
  - `description TEXT` — descrição natural da refeição
  - `calories_kcal NUMERIC`
  - `protein_g NUMERIC`
  - `carbs_g NUMERIC`
  - `fat_g NUMERIC`
  - `fiber_g NUMERIC`
  - `sugar_g NUMERIC`
  - `sodium_mg NUMERIC`
  - `water_ml NUMERIC`
  - `caffeine_mg NUMERIC`
  - `barcode TEXT` — código de barras escaneado (nullable)
  - `source TEXT DEFAULT 'manual'` — 'manual' | 'barcode' | 'ai_parsed'
  - `logged_at TIMESTAMPTZ DEFAULT now()`
- Index: `(user_id, log_date)`
- RLS: usuário vê/insere/atualiza/exclui apenas próprios logs

### Passo 46 — Migration 0011: body_composition_measurements + RLS

**Arquivo a criar:** `supabase/migrations/0011_body_composition.sql`
**Detalhes:**
- Tabela `body_composition_measurements`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `measurement_date DATE NOT NULL`
  - `weight_kg NUMERIC NOT NULL`
  - `body_fat_pct NUMERIC`
  - `lean_mass_kg NUMERIC`
  - `waist_cm NUMERIC`
  - `hip_cm NUMERIC`
  - `neck_cm NUMERIC`
  - `notes TEXT`
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Trigger: auto-calcular `lean_mass_kg = weight_kg * (1 - body_fat_pct / 100)` se body_fat_pct fornecido
- Index: `(user_id, measurement_date)` único
- RLS: usuário vê/insere/atualiza/exclui apenas próprios dados

### Passo 47 — Migration 0012: biohack_protocols + biohack_entries + RLS

**Arquivo a criar:** `supabase/migrations/0012_biohacking.sql`
**Detalhes:**
- Tabela `biohack_protocols`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `name TEXT NOT NULL`
  - `type TEXT` — 'sauna' | 'cold_plunge' | 'fasting' | 'breathwork' | 'meditation' | 'red_light' | 'other'
  - `description TEXT`
  - `is_active BOOLEAN DEFAULT true`
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Tabela `biohack_entries`:
  - `id BIGSERIAL PRIMARY KEY`
  - `protocol_id BIGINT REFERENCES biohack_protocols(id) ON DELETE CASCADE`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `entry_date DATE NOT NULL`
  - `duration_min INTEGER`
  - `perceived_effect INTEGER` (1–5, Likert scale)
  - `notes TEXT`
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Index: `(user_id, entry_date)` em biohack_entries
- RLS: usuário vê/insere/atualiza/exclui apenas próprios protocolos e entradas

### Passo 48 — Migration 0013: device_tokens + notifications_log + RLS

**Arquivo a criar:** `supabase/migrations/0013_notifications.sql`
**Detalhes:**
- Tabela `device_tokens`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `token TEXT NOT NULL`
  - `platform TEXT NOT NULL` — 'ios' | 'android'
  - `is_active BOOLEAN DEFAULT true`
  - `created_at TIMESTAMPTZ DEFAULT now()`
  - `updated_at TIMESTAMPTZ DEFAULT now()`
  - UNIQUE: `(user_id, token)`
- Tabela `notifications_log`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `trigger_type TEXT NOT NULL` — 'hrv_drop' | 'overtraining_risk' | 'fatigue_accumulated' | 'readiness_peak' | 'sleep_deficit' | 'deload_recommended'
  - `title TEXT`
  - `body TEXT`
  - `deep_link TEXT` — path do app para navegação
  - `cooldown_hours INTEGER`
  - `sent_at TIMESTAMPTZ DEFAULT now()`
- Index: `(user_id, trigger_type, sent_at)` para deduplicação
- RLS: usuário vê apenas próprios tokens/logs

### Passo 49 — Migration 0014: goals + goal_adjustments + goal_completions + RLS

**Arquivo a criar:** `supabase/migrations/0014_goals.sql`
**Detalhes:**
- Tabela `goals`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `domain TEXT NOT NULL` — 'training' | 'running' | 'recovery' | 'nutrition' | 'biohacking'
  - `title TEXT NOT NULL`
  - `description TEXT`
  - `target_type TEXT` — 'count' | 'duration' | 'distance' | 'frequency' | 'score'
  - `target_value NUMERIC`
  - `period TEXT DEFAULT 'weekly'` — 'daily' | 'weekly' | 'monthly'
  - `current_value NUMERIC DEFAULT 0`
  - `is_active BOOLEAN DEFAULT true`
  - `current_streak INTEGER DEFAULT 0`
  - `best_streak INTEGER DEFAULT 0`
  - `last_completed_period TEXT` — period_key da última completion
  - `created_at TIMESTAMPTZ DEFAULT now()`
  - `updated_at TIMESTAMPTZ DEFAULT now()`
- Tabela `goal_adjustments`:
  - `id BIGSERIAL PRIMARY KEY`
  - `goal_id BIGINT REFERENCES goals(id) ON DELETE CASCADE`
  - `signal_type TEXT` — 'overtraining' | 'peak_readiness' | 'low_readiness' | 'sleep_deficit' | 'manual'
  - `previous_value NUMERIC`
  - `new_value NUMERIC`
  - `adjustment_pct NUMERIC`
  - `reason TEXT`
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Tabela `goal_completions`:
  - `id BIGSERIAL PRIMARY KEY`
  - `goal_id BIGINT REFERENCES goals(id) ON DELETE CASCADE`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `period_key TEXT NOT NULL` — ex: '2026-W21' para semana ISO
  - `completed_at TIMESTAMPTZ DEFAULT now()`
  - UNIQUE: `(goal_id, period_key)`
- RLS: usuário vê/insere/atualiza apenas próprios dados

### Passo 50 — Migration 0015: strain_sessions (future-proof) + RLS

**Arquivo a criar:** `supabase/migrations/0015_strain_sessions.sql`
**Detalhes:**
- Tabela `strain_sessions`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `session_date DATE NOT NULL`
  - `source_type TEXT` — 'workout' | 'run'
  - `source_id BIGINT` — ID do workout ou run
  - `cardiovascular_strain NUMERIC` (0–100)
  - `muscular_strain NUMERIC` (0–100)
  - `nervous_system_fatigue NUMERIC` (0–100)
  - `total_strain NUMERIC` (0–100)
  - `heart_rate_zones JSONB` — distribuição por zona cardíaca
  - `created_at TIMESTAMPTZ DEFAULT now()`
- Index: `(user_id, session_date)`
- RLS: usuário vê apenas próprios dados

### Passo 51 — Migration 0016: predictions (future-proof) + RLS

**Arquivo a criar:** `supabase/migrations/0016_predictions.sql`
**Detalhes:**
- Tabela `predictions`:
  - `id BIGSERIAL PRIMARY KEY`
  - `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`
  - `prediction_date DATE` — data para a qual a predição foi feita
  - `generated_at TIMESTAMPTZ DEFAULT now()`
  - `prediction_type TEXT` — 'readiness' | 'fatigue' | 'injury_risk' | 'performance_peak'
  - `predicted_value NUMERIC`
  - `confidence_lower NUMERIC`
  - `confidence_upper NUMERIC`
  - `confidence_level NUMERIC` (0–1)
  - `metadata JSONB DEFAULT '{}'`
  - `was_accurate BOOLEAN` — nullable, preenchido após a data
  - `actual_value NUMERIC` — nullable, preenchido após a data
- Index: `(user_id, prediction_date, prediction_type)` único
- RLS: usuário vê apenas próprios dados

### Passo 52 — Migration 0017: Índices compostos para queries comuns

**Arquivo a criar:** `supabase/migrations/0017_performance_indexes.sql`
**Detalhes:**
- Criar índices adicionais para padrões de query frequentes:
  - `biometric_readings(user_id, recorded_at DESC)` — séries temporais
  - `sleep_sessions(user_id, sleep_date DESC)` — histórico de sono
  - `recovery_scores(user_id, score_date DESC)` — histórico de prontidão
  - `workouts(user_id, workout_date DESC)` — histórico de treinos
  - `runs(user_id, run_date DESC)` — histórico de corridas
  - `ai_insights(user_id, kind, for_date)` — cache de insights
  - `nutrition_logs(user_id, log_date)` — logs diários
  - `body_composition_measurements(user_id, measurement_date DESC)` — evolução corporal
  - `biohack_entries(user_id, entry_date)` — entradas de protocolo
  - `goals(user_id, domain, is_active)` — metas ativas
  - `strain_sessions(user_id, session_date)` — strain diário
  - `predictions(user_id, prediction_date, prediction_type)` — previsões

### Passo 53 — Aplicar todas as migrações

**Comando:** `npx supabase db push --linked --yes`
**Detalhes:**
- Verificar que o CLI do Supabase está instalado (`npx supabase --version`)
- Fazer login: `npx supabase login`
- Linkar projeto: `npx supabase link --project-ref gmtouvlhdmlxoilmnxwb`
- Executar push: `npx supabase db push --linked --yes`
- Verificar no dashboard que todas as tabelas foram criadas
- Executar seed de exercícios (210+ linhas de INSERT na migration 0008)

### Passo 54 — Gerar tipos TypeScript do schema do banco

**Comando:** `npx supabase gen types typescript --linked > src/types/database.ts`
**Detalhes:**
- O comando gera tipagem completa de todas as tabelas, colunas, enums
- Sobrescrever o placeholder criado no passo 13
- Verificar se o arquivo resultante tem os tipos `Database['public']['Tables']`, `Database['public']['Enums']`, etc.
- Exportar types auxiliares no `src/types/index.ts`:
  ```typescript
  import { Database } from './database';
  export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
  export type Insert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
  export type Update<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];
  export type Profile = Tables<'profiles'>;
  export type BiometricReading = Tables<'biometric_readings'>;
  // ... etc para todas as tabelas
  ```

---

## ✅ PHASE 3: Supabase Backend — Auth & Edge Functions

### Passo 55 — Configurar Supabase Auth (email/senha + magic link)

**Arquivo a criar/editar:** Supabase Dashboard, `src/features/auth/auth.service.ts`
**Detalhes:**
- No dashboard Supabase: Authentication → Providers → habilitar Email
- Configurar templates de email (confirmation, invite, magic link, reset password)
- Criar `src/features/auth/auth.service.ts`:
  - `signUp(email, password, name)` — registra + cria profile
  - `signIn(email, password)` — login
  - `signOut()` — logout + limpar stores
  - `resetPassword(email)` — envia email de reset
  - `getSession()` — recupera sessão atual
- Adicionar listener de auth state change no `app/_layout.tsx` para sincronizar com `auth.store`

### Passo 56 — Criar telas de autenticação: sign-in, sign-up, forgot-password

**Arquivos a criar:** `app/(auth)/_layout.tsx`, `app/(auth)/sign-in.tsx`, `app/(auth)/sign-up.tsx`, `app/(auth)/forgot-password.tsx`
**Detalhes:**
- `(auth)/_layout.tsx`: Stack navigator com header transparente, tema dark
- `sign-in.tsx`:
  - Campos: email, senha
  - Botão "Entrar"
  - Link "Esqueceu a senha?" → forgot-password
  - Link "Criar conta" → sign-up
  - Background AuroraBackground
  - Logo VythaLab centralizado no topo
  - Validação de campos (email válido, senha ≥ 6 caracteres)
  - Loading state no botão durante autenticação
  - Error state com mensagem amigável
- `sign-up.tsx`:
  - Campos: nome, email, senha, confirmar senha
  - Botão "Criar Conta"
  - Link "Já tem conta? Entrar" → sign-in
  - Validação: senhas iguais, email válido, nome não vazio
- `forgot-password.tsx`:
  - Campo: email
  - Botão "Enviar link de recuperação"
  - Feedback de sucesso: "Email enviado! Verifique sua caixa de entrada"

### Passo 57 — Criar (auth)/_layout.tsx com guarda de autenticação

**Arquivo a editar:** `app/(auth)/_layout.tsx`, `app/_layout.tsx`
**Detalhes:**
- No `app/_layout.tsx` raiz:
  - Verificar se há sessão ativa no `auth.store`
  - Se não autenticado → redirecionar para `(auth)/sign-in`
  - Se autenticado e sem profile → redirecionar para onboarding
  - Se autenticado e com profile → redirecionar para `(app)/home`
  - Mostrar splash screen durante verificação inicial

### Passo 58 — Criar fluxo de onboarding (criação de perfil)

**Arquivo a criar:** `app/(auth)/onboarding.tsx`
**Detalhes:**
- Tela de onboarding pós sign-up:
  - Campo: nome (pré-preenchido se veio do sign-up)
  - Campo: data de nascimento (date picker)
  - Campo: sexo biológico (segmented control: Masculino / Feminino / Outro)
  - Campo: objetivo primário (SelectableCard grid):
    - Perda de gordura
    - Ganho de massa muscular
    - Recomposição corporal
    - Manutenção
    - Performance
  - Campo: altura (cm)
  - Campo: peso atual (kg)
  - Campo: unidades (métrico / imperial) — default métrico
  - Botão "Começar" → salva profile no Supabase → redireciona para home
  - Validação de todos os campos obrigatórios

### Passo 59 — Edge Function: daily-brief (resumo diário IA)

**Arquivo a criar:** `supabase/functions/daily-brief/index.ts`
**Detalhes:**
- Função Deno que:
  - Recebe `user_id` via payload da request (autenticada)
  - Busca dados do usuário: profile, biometrics (últimos 7 dias), sleep (últimos 7 dias), recovery (últimos 7 dias), workouts (últimos 7 dias), runs (últimos 7 dias)
  - Constrói prompt para Claude com:
    - System prompt: especialista em fisiologia do exercício, coaching em pt-BR
    - Contexto biométrico completo
    - Instrução: gerar resumo diário de 3-4 parágrafos interpretando os dados
  - Chama API da Anthropic (Claude Sonnet 4.x) com prompt caching
  - Salva resultado em `ai_insights` com `kind = 'daily_brief'`, `for_date = hoje`
  - Retorna o insight gerado
  - Max tokens output: 500
  - Cache: se já existe insight para (user_id, daily_brief, hoje), retorna o cacheado

### Passo 60 — Edge Function: generate-insight (4 tipos de análise)

**Arquivo a criar:** `supabase/functions/generate-insight/index.ts`
**Detalhes:**
- Função Deno que:
  - Recebe `user_id` + `kind` ('recovery' | 'training' | 'sleep' | 'weekly_review')
  - Busca dados específicos conforme o kind:
    - recovery: HRV, RHR, readiness scores (14 dias)
    - training: workouts, sets, volume, strain (14 dias)
    - sleep: sleep phases, duration, consistency (14 dias)
    - weekly_review: todos os dados da semana atual (7 dias)
  - Constrói prompt específico por kind com instruções para Claude
  - Gera análise em pt-BR com interpretação fisiológica contextual
  - Salva em `ai_insights` com o `kind` correspondente
  - Retorna o insight gerado
  - Max tokens output: 800
  - Cache: verifica existência antes de gerar

### Passo 61 — Edge Function: weekly-narrative (narrativa semanal)

**Arquivo a criar:** `supabase/functions/weekly-narrative/index.ts`
**Detalhes:**
- Função Deno que:
  - Recebe `user_id` + `week_iso` (ex: '2026-W21')
  - Busca todos os dados fisiológicos da semana (biometrics, sleep, recovery, workouts, runs, nutrition)
  - Constrói prompt detalhado para narrativa em 4 parágrafos:
    1. Treino (volume, intensidade, progressão)
    2. Sono (consistência, qualidade, fases)
    3. Recuperação (HRV, FCR, prontidão, tendências)
    4. Semana (síntese geral, destaques, recomendações)
  - Estilo: storytelling humano, motivacional, personalizado
  - Gera via Claude, salva em `ai_insights` com `kind = 'weekly_narrative'`, `for_date = domingo da semana`
  - Retorna a narrativa
  - Max tokens output: 1000
  - Cache por semana ISO — gerada uma vez, disponível todo o período

### Passo 62 — Edge Function: coach-chat (IA conversacional)

**Arquivo a criar:** `supabase/functions/coach-chat/index.ts`
**Detalhes:**
- Função Deno que:
  - Recebe `user_id` + `message` + `conversation_history` (array de mensagens anteriores)
  - Constrói context builder:
    - Biometrics window (7-30 dias adaptativo)
    - User memory (profile + padrões extraídos)
    - Recent events (workouts, meals, sleep últimos 3 dias)
    - Active protocols (biohacking, supplements)
    - Goals + injury history
  - System prompt: coach de fisiologia com personalidade consistente (encorajador, científico, direto), pt-BR
  - Envia para Claude com histórico de conversa (últimas 10 mensagens)
  - Retorna resposta do coach
  - Salva em `ai_insights` com `kind = 'coach_chat'` para histórico
  - Max tokens output: 500
  - Prompt caching ativado para system prompt

### Passo 63 — Edge Function: daily-cron (geração automática em background)

**Arquivo a criar:** `supabase/functions/daily-cron/index.ts`
**Detalhes:**
- Função Deno acionada por Supabase Cron (schedule: `0 6 * * *` — 6am diário):
  - Busca todos os usuários ativos com novos dados sincronizados nas últimas 24h
  - Para cada usuário: chama a função `daily-brief` internamente (ou replica a lógica)
  - Salva o insight diário para cada usuário
  - Limita a N usuários por execução (evitar timeout)
  - Log de execução para debugging
- Configurar cron job no Supabase:
  ```sql
  SELECT cron.schedule('daily-brief-cron', '0 6 * * *', $$
    SELECT net.http_post(url:='https://<ref>.supabase.co/functions/v1/daily-cron', headers:='{"Authorization": "Bearer <service-key>"}'::jsonb);
  $$);
  ```

### Passo 64 — Edge Function: proactive-insights-cron (6 gatilhos push)

**Arquivo a criar:** `supabase/functions/proactive-insights-cron/index.ts`
**Detalhes:**
- Função Deno acionada por Supabase Cron (schedule: `*/30 * * * *` — a cada 30 min):
  - Para cada usuário ativo:
    1. Verifica HRV drop severo: compara último HRV com baseline 30d, se queda > 15% → trigger com cooldown 6h
    2. Verifica overtraining risk: fatigue score > 80 por 3+ dias → trigger cooldown 6h
    3. Verifica fadiga acumulada: strain acumulado 7d > threshold adaptativo → trigger cooldown 12h
    4. Verifica pico de prontidão: readiness > 85 e previsão de queda amanhã → trigger cooldown 24h
    5. Verifica déficit de sono: sono acumulado 3d < 21h → trigger cooldown 24h
    6. Verifica deload recomendado: 6+ semanas sem deload + sinais de overreaching → trigger cooldown 48h
  - Para cada trigger disparado:
    - Verifica `notifications_log` se já foi enviado dentro do cooldown
    - Se não: envia push notification via Expo Push API
    - Registra em `notifications_log` com timestamp
    - Deep-link: path do app para a tela relevante
  - Expo Push: usa token do `device_tokens` do usuário

### Passo 65 — Configurar chave Anthropic API nos secrets do Supabase

**Comando:** `supabase secrets set ANTHROPIC_API_KEY=sk-ant-... --project-ref gmtouvlhdmlxoilmnxwb`
**Detalhes:**
- Obter chave de API da Anthropic Console (https://console.anthropic.com)
- Configurar como secret no Supabase (acessível via `Deno.env.get('ANTHROPIC_API_KEY')` nas edge functions)
- Também configurar:
  - `EXPO_PUSH_TOKEN` (para envio de push notifications, se necessário pela edge function)
  - `SUPABASE_SERVICE_ROLE_KEY` (para operações admin nas edge functions — já disponível nativamente)

### Passo 66 — Implementar estratégia de prompt caching

**Arquivo a editar:** `supabase/functions/_shared/claude.ts` (novo arquivo compartilhado)
**Detalhes:**
- Criar `supabase/functions/_shared/claude.ts` com utilitários compartilhados:
  - `createClaudeClient()` — instância do cliente Anthropic
  - `buildCachedSystemPrompt(prompt: string)` — adiciona marcação de cache ao system prompt
  - `callClaude(systemPrompt, userMessage, maxTokens)` — wrapper com retry (3 tentativas)
  - `parseClaudeResponse(response)` — extrai texto da resposta
- Implementar cache de prompts:
  - System prompts grandes (perfil + contexto fisiológico) marcados com `cache_control: { type: 'ephemeral' }`
  - Reduz latência e custo em chamadas repetidas
- Adicionar tratamento de erro robusto com fallback message em pt-BR

### Passo 67 — Implementar cache de insights por (user_id, kind, for_date)

**Arquivo a criar:** `supabase/functions/_shared/insight-cache.ts`
**Detalhes:**
- Função `getCachedInsight(userId, kind, forDate)`:
  - Query em `ai_insights` WHERE user_id = X, kind = Y, for_date = Z
  - Se encontrado e `is_cached = true`, retorna o conteúdo
- Função `saveInsight(userId, kind, forDate, content, metadata)`:
  - Upsert em `ai_insights` com ON CONFLICT (user_id, kind, for_date) DO UPDATE
  - Marca `is_cached = true`
- Usado por todas as edge functions de IA para evitar regeneração desnecessária

---

## PHASE 4: MVP — Dashboard Biométrico (home.tsx)

### Passo 68 — Construir layout da tela home.tsx

**Arquivo a criar:** `app/(app)/home.tsx`
**Detalhes:**
- Estrutura de layout:
  - `ScrollView` com `AuroraBackground` como fundo
  - Header: "VythaLab" + badge com data atual + ícone de perfil (→ profile)
  - Seção 1: Card de Prontidão (RingScore + banda de recuperação)
  - Seção 2: Cards de vitais (HRV, FCR, Sono) em grid 3 colunas
  - Seção 3: Card do Coach IA (último daily_brief)
  - Seção 4: Ações rápidas (4 botões em grid 2×2)
  - Seção 5: Check-in de bem-estar (emoji feedback)
  - Pull-to-refresh no ScrollView
- Padding horizontal: `spacing.base`
- Gap entre seções: `spacing.section`

### Passo 69 — Implementar fetch do score de prontidão

**Arquivo a criar:** `src/features/dashboard/hooks/useReadinessScore.ts`
**Detalhes:**
- Hook `useReadinessScore()`:
  - Usa `useQuery` do TanStack Query
  - Query key: `['readiness', 'today']`
  - Query fn: `supabase.from('recovery_scores').select('*').eq('user_id', userId).eq('score_date', today).single()`
  - Retorna: `{ score, band, isLoading, error, refetch }`
  - Config: `staleTime: 5 * 60 * 1000` (5 min)
  - Placeholder data do cache offline via React Query persist

### Passo 70 — Construir display RingScore com progresso animado

**Integrar no home.tsx**
**Detalhes:**
- Usar componente `RingScore` criado no passo 26
- Posicionar centralizado no card de prontidão
- Props: `score={readinessScore}`, `size={180}`, `strokeWidth={12}`, `animated={true}`
- Cor dinâmica baseada no score (ready ≥ 70, caution 40-69, strain < 40)
- Abaixo do anel: label "Prontidão" em variant="label", score numérico em variant="h3"

### Passo 71 — Construir indicador de banda de recuperação

**Integrar no home.tsx**
**Detalhes:**
- Abaixo do RingScore, mostrar banda de recuperação:
  - Badge colorido: "Acima do Baseline" (ready), "Dentro do Baseline" (caution), "Abaixo do Baseline" (strain)
  - Texto interpretativo: "Sua prontidão está 8% acima do seu basal pessoal"
  - Indicador visual: barra slim horizontal com marcador de posição relativa ao baseline

### Passo 72 — Construir cards de sinais vitais (HRV, FCR, Sono)

**Integrar no home.tsx**
**Detalhes:**
- Grid horizontal de 3 cards (GlassCard compacto):
  - Card HRV:
    - Ícone cyan (coração com onda)
    - Valor em variant="metricSm" (ex: "62 ms")
    - Delta com MetricDelta (ex: "+3 ms" ou "-5 ms")
    - Label "VFC" em variant="label"
  - Card FCR (Resting Heart Rate):
    - Ícone cyan
    - Valor: "54 bpm"
    - Delta: "-2 bpm"
    - Label "FCR"
  - Card Sono:
    - Ícone magenta
    - Valor: "7h 23min"
    - Delta: "+15min"
    - Label "Sono"
- Fetch de dados via hooks dedicados: `useBiometrics()`, `useSleep()`

### Passo 73 — Construir card do Coach IA persistente

**Integrar no home.tsx**
**Detalhes:**
- Card GlassCard com:
  - Header: ícone + "Coach IA" + badge "Hoje"
  - Conteúdo: texto do insight `daily_brief` (primeiros 2 parágrafos)
  - Botão "Ver análise completa" → navega para `coach.tsx`
  - Botão "Fazer pergunta" → navega para `coach.tsx` com input aberto
- Fetch do insight via `useDailyBrief()`:
  - Query key: `['insight', 'daily_brief', today]`
  - Query fn: busca em `ai_insights` WHERE kind = 'daily_brief', for_date = today
  - Se não existir: mostra placeholder "Seu resumo diário está sendo gerado..." com botão "Gerar agora"
- Animação de fade-in quando insight carrega

### Passo 74 — Construir ações rápidas

**Integrar no home.tsx**
**Detalhes:**
- Grid 2×2 de botões (GlassCard touchable):
  1. "Registrar Treino" (ícone: haltere) → `workout-active.tsx`
  2. "Iniciar Corrida" (ícone: corrida) → `run-active.tsx`
  3. "Registrar Refeição" (ícone: prato) → `nutrition.tsx` com modal de log
  4. "Registrar Peso" (ícone: balança) → `body-composition.tsx` com modal de medição
- Cada botão: ícone grande, label abaixo, cor de accent diferente

### Passo 75 — Construir sistema de feedback de bem-estar

**Integrar no home.tsx**
**Detalhes:**
- Card "Como você está hoje?" com 5 emojis:
  - 😫 (Muito cansado) → 😊 (Muito bem)
  - Escala Likert 1-5
- Emoji selecionado ganha escala 1.2 e glow colorido
- Ao selecionar, salva em `user_feedback` (podemos usar metadata no recovery_scores ou tabela separada)
- Feedback visual: badge "Obrigado! Isso ajuda o Coach a entender melhor seu estado"

### Passo 76 — Implementar pull-to-refresh com optimistic UI

**Integrar no home.tsx**
**Detalhes:**
- `RefreshControl` no ScrollView:
  - `onRefresh`: invalida queries do React Query (readiness, biometrics, sleep, insights)
  - `tintColor`: `colors.violet`
  - Mostra indicador de última sincronização: "Sincronizado há 3 min"
- Dados são servidos do cache local enquanto refetch ocorre em background (optimistic)

### Passo 77 — Adicionar estados de loading com SkeletonPlaceholder

**Integrar no home.tsx**
**Detalhes:**
- Enquanto queries estão no estado `isLoading` (primeira carga):
  - Mostrar `SkeletonRing` no lugar do RingScore
  - `SkeletonMetric` ×3 no lugar dos cards de vitais
  - `SkeletonCard` no lugar do card do Coach
  - `SkeletonRow` ×4 no lugar das ações rápidas
- Transição suave de skeleton → conteúdo com fade-in (MotiView animate opacity 0→1)

---

## PHASE 5: MVP — Sistema de Recuperação (recovery.tsx)

### Passo 78 — Construir layout da tela recovery.tsx

**Arquivo a criar:** `app/(app)/recovery.tsx`
**Detalhes:**
- `ScrollView` com AuroraBackground
- Header: "Recuperação" + data atual
- Seção 1: Score de Prontidão (RingScore menor + banda)
- Seção 2: Gráfico de tendência HRV 14 dias
- Seção 3: Gráfico de tendência FCR 14 dias
- Seção 4: Arquitetura do Sono (última noite)
- Seção 5: Fatores com pesos (HRV, FCR, Sono — FactorRow)
- Seção 6: Detecção de anomalias
- Seção 7: Histórico de prontidão (lista vertical)
- Seção 8: Strain Engine (cardiovascular + muscular)
- Seção 9: Fadiga de overtraining
- Seção 10: Previsão 7 dias (placeholder)
- Seção 11: Heatmaps de performance

### Passo 79 — Implementar gráfico de tendência HRV (14 dias)

**Integrar no recovery.tsx**
**Detalhes:**
- Hook `useHrvTrend()`:
  - Query key: `['biometrics', 'hrv', '14d']`
  - Query fn: `supabase.from('biometric_readings').select('hrv_ms, recorded_at').eq('user_id', userId).gte('recorded_at', 14daysAgo).order('recorded_at', ascending: true)`
- GlowLineChart configurado:
  - Cor da linha: `colors.cyan`
  - Glow color: `colors.cyan` com opacidade 0.15
  - Área abaixo da linha preenchida com gradiente (cyan com fade)
  - Pontos de dados com círculo no último valor
  - Linha de baseline tracejada (média 30d)
  - Tooltip ao tocar em ponto de dados

### Passo 80 — Implementar gráfico de tendência FCR (14 dias)

**Integrar no recovery.tsx**
**Detalhes:**
- Hook `useRhrTrend()`:
  - Query key: `['biometrics', 'rhr', '14d']`
  - Query fn: `supabase.from('biometric_readings').select('resting_hr_bpm, recorded_at').eq('user_id', userId).gte('recorded_at', 14daysAgo).order('recorded_at', ascending: true)`
- GlowLineChart configurado:
  - Cor da linha: `colors.magenta`
  - Glow: `colors.magenta` 0.15
  - Baseline tracejada
  - Eixo Y invertido conceitualmente (FCR mais baixo = melhor; nota visual no chart)

### Passo 81 — Construir visualização de Arquitetura do Sono

**Integrar no recovery.tsx**
**Detalhes:**
- Hook `useLatestSleep()`:
  - Query key: `['sleep', 'latest']`
  - Query fn: busca última sleep_session do usuário
- Usar componente `SleepArchitecture` do passo 30
- Abaixo da arquitetura: cards com breakdown numérico de cada fase
  - Deep: X min (Y%)
  - REM: X min (Y%)
  - Light: X min (Y%)
  - Awake: X min (Y%)
  - Total: X h Y min

### Passo 82 — Implementar display de fatores com pesos

**Integrar no recovery.tsx**
**Detalhes:**
- Usar componente `FactorRow` para cada fator:
  - HRV: peso 40%, ícone cyan, valor atual vs baseline
  - FCR: peso 35%, ícone magenta, valor atual vs baseline
  - Sono: peso 25%, ícone violet, duração vs ideal
- Cada FactorRow mostra:
  - Barra de peso proporcional
  - Valor atual com delta
  - Interpretação contextual (ex: "11% abaixo do seu basal")

### Passo 83 — Construir indicadores de detecção de anomalias

**Integrar no recovery.tsx**
**Detalhes:**
- Hook `useAnomalies()`:
  - Analisa recovery_scores recentes para `anomaly_detected = true`
  - Busca detalhes do campo `anomaly_detail`
- Card "Anomalias Detectadas":
  - Se nenhuma anomalia: "Nenhuma anomalia detectada nos últimos 7 dias ✓" (cor ready)
  - Se anomalia: card com borda strain, descrição da anomalia
  - Ex: "Sua VFC de hoje (42ms) está 2.1 desvios-padrão abaixo do seu basal. Possível sobrecarga de treino ou início de doença."
  - Botão "Ver detalhes" → expande explicação completa

### Passo 84 — Construir lista de histórico de prontidão

**Integrar no recovery.tsx**
**Detalhes:**
- Hook `useReadinessHistory()`:
  - Query key: `['recovery', 'history', '30d']`
  - Busca recovery_scores dos últimos 30 dias ordenados por data DESC
- FlatList (dentro do ScrollView com altura limitada ou nested scroll) com cada dia:
  - Data formatada
  - Score com Badge colorido
  - Banda de recuperação
  - Delta em relação ao dia anterior
- Toque em um dia → BottomSheet com detalhes completos (fatores, métricas, interpretação)

### Passo 85 — Implementar visualização do Strain Engine

**Integrar no recovery.tsx**
**Detalhes:**
- Hook `useStrainData()`:
  - Busca strain_sessions dos últimos 7 dias
  - Se tabela estiver vazia (pré-V2), calcula estimativa client-side:
    - Cardiovascular: baseado em runs + intensidade de workouts
    - Muscular: baseado em volume × intensidade dos workouts
- Card "Strain Engine":
  - Dois indicadores lado a lado:
    - Strain Cardiovascular (0-100) — barra de progresso horizontal
    - Strain Muscular (0-100) — barra de progresso horizontal
  - Badge: "Baixo" / "Moderado" / "Alto" / "Muito Alto"
  - Texto interpretativo

### Passo 86 — Construir display de fadiga de overtraining

**Integrar no recovery.tsx**
**Detalhes:**
- Card "Fadiga Acumulada":
  - Score de fadiga (0-100) calculado como:
    - Média ponderada de: strain acumulado 7d, queda de HRV, aumento de FCR, déficit de sono
  - Indicador visual: gauge semicircular
  - Zonas: Verde (0-30: Recuperado), Amarelo (31-60: Fadiga moderada), Laranja (61-80: Fadiga alta), Vermelho (81-100: Risco de overtraining)
  - Se score > 80: alerta proeminente com recomendação de deload

### Passo 87 — Construir placeholder de previsão 7 dias

**Integrar no recovery.tsx**
**Detalhes:**
- Card "Previsão de Prontidão":
  - Se V2/V3 ainda não implementado: mostrar "Em breve — Prediction Engine"
  - Botão "Ver Gêmeo Digital" → navega para `digital-twin.tsx`
  - Placeholder gráfico com linha tracejada futurista

### Passo 88 — Construir grid de heatmaps de performance

**Integrar no recovery.tsx**
**Detalhes:**
- Grid de heatmap placeholder (preparação para V3):
  - Eixos: dias da semana (colunas) × períodos do dia (linhas)
  - Ou: datas (colunas) × métrica (linhas)
  - Células coloridas em gradiente strain → ready
- Toque em célula → BottomSheet com:
  - Score da célula
  - Barra de progresso animada (Moti)
  - Interpretação contextual (pt-BR)
  - Dados brutos daquele período
- Por enquanto, dados mockados ou agregados de recovery_scores

### Passo 89 — Implementar drill-down animado do heatmap

**Integrar no recovery.tsx**
**Detalhes:**
- Ao tocar em qualquer célula do heatmap:
  - Animação de escala na célula (scale 1.1 → 1.0)
  - BottomSheet sobe com:
    - Cabeçalho com data/período
    - Score em RingScore pequeno (size 80)
    - Barra de progresso horizontal animada com Reanimated (width 0→target)
    - Texto interpretativo em variant="body"
    - Dados de suporte (métricas daquele período)
  - Fechar: swipe down ou botão X

---

## PHASE 6: MVP — Recovery Timeline (recovery-timeline.tsx)

### Passo 90 — Construir tela modal recovery-timeline.tsx

**Arquivo a criar:** `app/recovery-timeline.tsx`
**Detalhes:**
- Tela apresentada como modal (Stack screen com presentation: 'modal')
- AuroraBackground como fundo
- Header: "Timeline Fisiológica" + botão fechar (X)
- Subtítulo: "Últimos 7 dias do seu corpo"
- Timeline vertical com linha central conectando eventos

### Passo 91 — Implementar timeline de 7 dias com conexões visuais

**Integrar no recovery-timeline.tsx**
**Detalhes:**
- Hook `useTimelineData()`:
  - Busca dados dos últimos 7 dias: recovery_scores, workouts, runs, sleep_sessions, biometric_readings
  - Organiza em array cronológico de "eventos fisiológicos"
- Renderização:
  - Linha vertical central (2px, gradiente violet → cyan)
  - Eventos alternados esquerda/direita:
    - Esquerda: eventos de esforço (treinos, corridas)
    - Direita: eventos de recuperação (sono, prontidão)
  - Círculos na linha para cada evento (cor por tipo)
  - Conexões curvas (arcos SVG) entre eventos relacionados

### Passo 92 — Construir cards de timeline com glassmorphism animado

**Integrar no recovery-timeline.tsx**
**Detalhes:**
- Cada evento é um GlassCard compacto:
  - Ícone representativo (haltere, cama, coração, etc.)
  - Data/hora
  - Métrica principal (ex: "Treino: 3200 kg volume")
  - Badge de tipo
- Animação de entrada:
  - Cards entram com `translateX` (da borda para posição) + `opacity` (0→1)
  - Animações stagger com 100ms de delay entre cards
  - Scroll revela cards progressivamente (useAnimatedScrollHandler)

### Passo 93 — Implementar notas causais entre eventos

**Integrar no recovery-timeline.tsx**
**Detalhes:**
- Entre eventos relacionados, pequenas notas conectando-os:
  - Ex: [Treino intenso Qui] ---> "Causou queda de 12% no HRV" ---> [HRV baixo Sex]
  - Ex: [Sono 8.5h Sex] ---> "Recuperação completa, HRV normalizou" ---> [HRV normal Sáb]
- Notas são cards menores (variant="caption"), cor textSecondary
- Linhas tracejadas conectando nota aos eventos
- Texto gerado por heurística (regras cliente-side) ou via insight do Claude (se disponível)

### Passo 94 — Construir scrolling cinematográfico com Moti

**Integrar no recovery-timeline.tsx**
**Detalhes:**
- `Animated.ScrollView` com `onScroll` handler (Reanimated)
- Efeito parallax leve no fundo Aurora
- Cards ganham opacidade e escala baseado na posição de scroll (efeito "reveal")
- Círculos na linha central pulsam (scale 1→1.2→1) quando entram no viewport
- Último card (hoje) tem glow violet proeminente

---

## PHASE 7: MVP — Sistema de Treinos (train.tsx, workout-active.tsx, template-edit.tsx, exercise-picker.tsx)

### Passo 95 — Construir tela train.tsx com lista de treinos e fichas

**Arquivo a criar:** `app/(app)/train.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Treinar" + data
- Seção 1: Botão "Treino Livre" (destaque, full-width, cor violet)
  - Ao tocar: navega para `workout-active.tsx` sem template_id
- Seção 2: "Fichas de Treino" (SectionHeader + "Gerenciar" → template-edit)
  - Lista horizontal de cards de fichas (FlatList horizontal)
  - Cada card: nome da ficha, número de exercícios, última vez usada
  - Toque: inicia treino com aquela ficha → navega para `workout-active.tsx` com template_id
- Seção 3: "Histórico de Treinos" (lista vertical)
  - Últimos 20 treinos, cada um expandable mostrando exercícios e sets
  - Badge de volume total, duração
- FAB (botão flutuante) "+" para iniciar treino livre rapidamente

### Passo 96 — Implementar lógica de logging de treino (livre vs ficha)

**Arquivo a criar:** `src/features/training/hooks/useWorkoutSession.ts`
**Detalhes:**
- Hook `useWorkoutSession(templateId?)`:
  - Estado: `exercises[]`, `startTime`, `isActive`, `templateData`
  - Se templateId: carrega ficha com exercícios e sets padrão pré-preenchidos
  - Se livre: começa com lista vazia, usuário adiciona exercícios do exercise-picker
  - Funções:
    - `addExercise(exerciseId)` — adiciona à lista
    - `removeExercise(index)` — remove da lista
    - `updateSet(exerciseIndex, setIndex, data)` — atualiza peso/reps/RPE
    - `addSet(exerciseIndex)` — adiciona nova série ao exercício
    - `completeWorkout()` — salva no Supabase
  - Timer de descanso: `restTimers[exerciseIndex]` estado por exercício

### Passo 97 — Construir tela modal workout-active.tsx

**Arquivo a criar:** `app/workout-active.tsx`
**Detalhes:**
- Tela fullscreen ou modal com fundo void
- Header fixo no topo:
  - Nome do treino (ou "Treino Livre")
  - Cronômetro ao vivo (MM:SS) desde o início do treino
  - Botão "Concluir"
  - [Futuro] LiveHrPill do BLE (será integrado depois)
- Corpo: FlatList de exercícios:
  - Cada exercício é um card expansível:
    - Header: nome do exercício + grupo muscular (Badge)
    - Coluna "Anterior": dados da última vez que fez este exercício (peso × reps)
    - Tabela de sets:
      - Colunas: Set #, Peso (kg), Reps, RPE, ✓
      - Inputs inline para cada célula (TextInput com validação numérica)
      - Checkbox para marcar set como concluído
    - Botão "+ Adicionar Série"
    - Timer de descanso: após marcar set concluído, inicia contagem regressiva
  - Botão "+ Adicionar Exercício" no final → abre exercise-picker

### Passo 98 — Implementar tracking de séries (peso, reps, RPE)

**Integrar no workout-active.tsx**
**Detalhes:**
- Componente `SetRow`:
  - Coluna 1: número do set (label)
  - Coluna 2: TextInput para peso (placeholder: peso anterior)
  - Coluna 3: TextInput para reps (placeholder: reps anteriores)
  - Coluna 4: TextInput para RPE 1-10 (ou slider rápido)
  - Coluna 5: CheckBox animado (Moti scale on check)
- Validação:
  - Peso: número positivo, máx 999.9 kg
  - Reps: inteiro 1-100
  - RPE: número 1-10 com step 0.5
- Ao marcar set concluído:
  - Checkbox anima (scale + cor verde)
  - Inicia timer de descanso automaticamente
  - Salva localmente (Zustand store para resiliência)

### Passo 99 — Construir coluna "Desempenho Anterior"

**Integrar no workout-active.tsx**
**Detalhes:**
- Para cada exercício adicionado:
  - Buscar última ocorrência deste exercício em workouts anteriores do usuário
  - Hook `usePreviousPerformance(exerciseId)`:
    - Query: `workout_exercises` + `sets` da última sessão que contém este exercise_id
    - Retorna: `{ weight, reps, rpe, date }` por set
  - Exibir como coluna fantasma/label ao lado dos inputs:
    - Texto pequeno (variant="caption", cor textMuted)
    - Ex: "Anterior: 80kg × 10 × 8.0 RPE"
    - Ajuda usuário a progredir carga

### Passo 100 — Construir timer de descanso automático

**Integrar no workout-active.tsx**
**Detalhes:**
- Componente `RestTimer`:
  - Estado: `restTime` (default 90s, configurável por exercício)
  - Disparado após marcar set como concluído
  - Display: círculo com contagem regressiva (similar a RingScore pequeno)
    - Tempo restante em variant="metricSm"
    - Anel de progresso (360° → 0°)
  - Botão "+30s" para estender
  - Botão "Pular" para encerrar
  - Vibração + notificação local (se app em background) ao finalizar
  - Cor do anel transiciona: violet (cheio) → caution (metade) → strain (acabando)
- Múltiplos timers? Não — apenas um ativo por vez (último set concluído)

### Passo 101 — Construir modal template-edit.tsx

**Arquivo a criar:** `app/template-edit.tsx`
**Detalhes:**
- Tela modal para criar/editar fichas de treino
- Campos:
  - Nome da ficha (TextInput)
  - Descrição (TextInput multiline)
  - Lista de exercícios com sets padrão:
    - Cada exercício: nome, séries default, reps default, peso default, RPE default, descanso default
    - Swipe left para remover exercício
    - Drag handle para reordenar (via react-native-draggable-flatlist)
  - Botão "+ Adicionar Exercício" → abre exercise-picker
- Botão "Salvar Ficha" → upsert em workout_templates + workout_template_exercises
- Botão "Excluir Ficha" (apenas se editando existente) com confirmação

### Passo 102 — Construir modal exercise-picker.tsx (210+ exercícios)

**Arquivo a criar:** `app/exercise-picker.tsx`
**Detalhes:**
- Tela modal com busca e lista acordeão
- Barra de busca no topo (TextInput com ícone de lupa):
  - Filtra exercícios por nome em tempo real
- Lista agrupada por grupo muscular (SectionList):
  - Peito, Costas, Pernas, Ombros, Braços, Core, Cardio
  - Cada grupo é um accordion (tap expande/colapsa)
- Cada exercício: linha com nome + Badge do equipamento
- Toque em exercício: seleciona e volta para tela anterior (com callback)
- Indicador de selecionados (se múltiplos)
- Suporte a múltipla seleção? Sim, para adicionar vários de uma vez à ficha

### Passo 103 — Implementar salvamento de treino concluído

**Arquivo a criar:** `src/features/training/services/saveWorkout.ts`
**Detalhes:**
- Função `saveCompletedWorkout(session)`:
  - Abre transação ou executa em sequência:
    1. INSERT em `workouts` (user_id, date, duration, volume, template_id?, completed_at)
    2. Para cada exercício: INSERT em `workout_exercises` (workout_id, exercise_id, sort_order)
    3. Para cada set: INSERT em `sets` (workout_exercise_id, set_number, weight, reps, RPE)
  - Retorna o workout criado
- Otimistic UI:
  - Ao pressionar "Concluir Treino", mostra confirmação com resumo
  - Salva no background, navega de volta para train.tsx
  - Se erro: toast de erro + dados mantidos no Zustand para retry
- Cálculo de volume total: Σ(peso × reps) para todos os sets

### Passo 104 — Construir visualização de histórico de treinos

**Integrar no train.tsx**
**Detalhes:**
- Hook `useWorkoutHistory()`:
  - Query: workouts dos últimos 90 dias com workout_exercises e sets aninhados
  - Ordenado por workout_date DESC
  - Paginação: 20 por página, infinite scroll
- Cada card de treino no histórico:
  - Data formatada, duração, volume total
  - Badge: "Ficha: Upper Body" ou "Treino Livre"
  - Toque expande: mostra exercícios com sets (tabela compacta)
  - Swipe actions: "Repetir este treino" (cria nova sessão com mesmos exercícios)
- Placeholder: "Nenhum treino registrado ainda. Comece seu primeiro treino!"

---

## PHASE 8: MVP — Rastreamento de Corridas (run-active.tsx)

### Passo 105 — Construir tela fullscreen run-active.tsx

**Arquivo a criar:** `app/run-active.tsx`
**Detalhes:**
- Tela fullscreen (status bar hidden, gesture back bloqueado durante corrida)
- Fundo void escuro
- Estrutura de layout:
  - Header compacto: ícone voltar (com confirmação "Encerrar corrida?")
  - Métricas ao vivo (centro da tela, grandes):
    - Distância (km) — variant="metric" gigante
    - Ritmo (min/km) — variant="metricSm"
    - Duração (MM:SS) — variant="metricSm"
    - [Futuro] FC ao vivo do BLE — LiveHrPill no topo
  - Mapa SVG da rota em miniatura (metade inferior)
  - Botões de controle na parte inferior:
    - "Pausar" / "Retomar"
    - "Encerrar"

### Passo 106 — Implementar tracking GPS (expo-location)

**Arquivo a criar:** `src/features/running/hooks/useGpsTracking.ts`
**Detalhes:**
- Instalar: `npx expo install expo-location`
- Hook `useGpsTracking()`:
  - Solicita permissão `ACCESS_FINE_LOCATION` (foreground)
  - Configura `Location.watchPositionAsync` com:
    - `accuracy: Location.Accuracy.BestForNavigation`
    - `distanceInterval: 5` (metros) — atualiza a cada 5m
    - `timeInterval: 2000` (ms) — no máximo a cada 2s
  - Mantém array de `routePoints: { latitude, longitude, timestamp, altitude? }[]`
  - Calcula em tempo real:
    - `totalDistance`: soma cumulativa das distâncias entre pontos (Haversine)
    - `currentPace`: tempo / distância dos últimos 100m (rolling window)
    - `avgPace`: tempo total / distância total
    - `elapsedTime`: Date.now() - startTime (com pausas subtraídas)
  - Estado: `isTracking`, `isPaused`, `pausedDuration`

### Passo 107 — Construir overlay de métricas ao vivo

**Integrar no run-active.tsx**
**Detalhes:**
- Componente `LiveMetrics`:
  - Distância: formata em km com 2 casas decimais (ex: "5.23 km")
  - Ritmo atual: formata como MM:SS /km (ex: "5'42\" /km")
  - Duração: formata como HH:MM:SS
  - Atualização a cada 1 segundo (setInterval para o timer)
- Animações:
  - Métricas usam `MotiView` com transição suave entre valores (animate presence)
  - Cor do ritmo: ready se abaixo do target, caution se próximo, strain se acima
- Layout responsivo: empilhado verticalmente no centro

### Passo 108 — Construir mapa SVG da rota

**Integrar no run-active.tsx (durante e pós corrida)**
**Detalhes:**
- Componente `RouteMap`:
  - Usa `react-native-svg` para renderizar a rota
  - Converte coordenadas (lat, lng) → coordenadas SVG (x, y) com escala e centralização
  - Calcula bounding box dos pontos para fit automático no canvas
  - Desenha polyline com `stroke={colors.cyan}`, `strokeWidth={3}`, `strokeLinecap="round"`
  - Glow: polyline duplicada com `strokeWidth={8}`, `opacity={0.15}`, `stroke={colors.cyan}`
  - Marcador de início (círculo verde) e posição atual (círculo pulsante violet)
- Atualiza em tempo real conforme novos pontos são adicionados
- Mini-mapa durante corrida, expande no resumo pós-corrida

### Passo 109 — Implementar funcionalidade pause/resume

**Integrar no run-active.tsx**
**Detalhes:**
- Botão "Pausar" centralizado na parte inferior (ícone pause, cor caution)
  - Ao pressionar: pausa tracking GPS (`watchPositionAsync.remove()`)
  - Congela timer e métricas
  - Muda botão para "Retomar" (ícone play, cor ready)
  - Registra timestamp da pausa para cálculo de `pausedDuration`
- Botão "Retomar":
  - Reinicia `watchPositionAsync`
  - Retoma timer e cálculo de métricas
  - Muda botão para "Pausar"
- Botão "Encerrar" (ícone stop, cor strain):
  - Diálogo de confirmação: "Encerrar corrida? Os dados serão salvos."
  - Se confirmar: salva corrida e navega para resumo

### Passo 110 — Construir auto-save ao completar corrida

**Arquivo a criar:** `src/features/running/services/saveRun.ts`
**Detalhes:**
- Função `saveCompletedRun(runData)`:
  - Calcula métricas finais:
    - `distance_m`: distância total em metros
    - `duration_sec`: tempo total em segundos (descontando pausas)
    - `avg_pace_sec_per_km`: (duration_sec / distance_m) * 1000
    - `route_points`: array completo de coordenadas (comprimir se > 1000 pontos?)
  - INSERT em `runs`
  - Retorna o run salvo
- Tela de resumo pós-corrida (dentro de run-active ou nova tela):
  - Mapa SVG da rota completa (tela cheia)
  - Métricas finais: distância, duração, ritmo médio, ritmo por km (splits)
  - Gráfico de ritmo ao longo da corrida (GlowLineChart: eixo X = km, eixo Y = pace)
  - Botão "Salvar e Voltar" → navega para home

### Passo 111 — Implementar lista de histórico de corridas

**Integrar no train.tsx ou em nova seção**
**Detalhes:**
- Hook `useRunHistory()`:
  - Query: runs dos últimos 90 dias
  - Ordenado por run_date DESC
- Cada card de corrida no histórico:
  - Data, distância, duração, ritmo médio
  - Badge de pace
  - Toque expande: mapa SVG da rota + gráfico de splits
- Placeholder: "Nenhuma corrida registrada. Que tal sua primeira?"

---

## PHASE 9: MVP — Insights IA Hub (insights.tsx)

### Passo 112 — Construir tela insights.tsx com cards de insight

**Arquivo a criar:** `app/(app)/insights.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Insights" + badge "IA"
- Seção 1: Card "Resumo Diário" (destaque, maior)
  - Se já gerado hoje: mostra conteúdo
  - Se não: botão "Gerar Resumo Diário"
- Seção 2: Grid 4 cards de análise (2×2):
  - "Recuperação" (ícone cyan)
  - "Treino" (ícone violet)
  - "Sono" (ícone magenta)
  - "Revisão Semanal" (ícone teal)
- Seção 3: Card "Narrativa Semanal" (se já gerada para esta semana ISO)
  - Conteúdo em 4 parágrafos com separadores visuais
  - Botão "Regenerar" (com confirmação)

### Passo 113 — Implementar botão "Gerar Resumo Diário"

**Integrar no insights.tsx**
**Detalhes:**
- Hook `useGenerateInsight(kind)`:
  - `useMutation` do React Query
  - Chama edge function `daily-brief` ou `generate-insight` via `supabase.functions.invoke()`
  - On success: invalida query de cache daquele insight
- Botão "Gerar Resumo Diário":
  - Ao pressionar: loading spinner + label "Gerando..."
  - Chama `generateInsight.mutate({ kind: 'daily_brief' })`
  - On success: fade-in do conteúdo gerado
  - On error: toast com mensagem de erro + botão "Tentar novamente"
- Cache: se insight já existe para hoje, mostra conteúdo imediatamente (sem chamada)

### Passo 114 — Implementar 4 análises sob demanda

**Integrar no insights.tsx**
**Detalhes:**
- Cada card de análise:
  - Estado inicial: ícone + título + descrição curta + botão "Gerar"
  - Ao gerar: chamada para `generate-insight` com o kind correspondente:
    1. `recovery`: análise de VFC, FCR, prontidão (14 dias)
    2. `training`: análise de volume, intensidade, progressão (14 dias)
    3. `sleep`: análise de consistência, fases, qualidade (14 dias)
    4. `weekly_review`: síntese da semana completa
  - Conteúdo gerado: texto expandido com insights do Claude
  - Cada card mantém estado independente
- Indicador visual: badge "Gerado hoje" ou "Gerado em 24/05"

### Passo 115 — Construir componente de card de insight

**Arquivo a criar:** `src/features/insights/components/InsightCard.tsx`
**Detalhes:**
- Props: `title`, `icon`, `kind`, `insight?`, `isLoading`, `onGenerate`
- Estrutura:
  - GlassCard com padding interno
  - Header: ícone + título + badge de status (data ou "Novo")
  - Body:
    - Se isLoading: SkeletonPlaceholder (3 linhas de texto)
    - Se insight: texto com variant="body", formatado com quebras de parágrafo
    - Se vazio: descrição placeholder + botão "Gerar"
  - Footer: botão de ação (Gerar / Regenerar / Compartilhar)
- Animação de entrada: fade-in + slide-up (MotiView)
- Claude badge no canto inferior direito (ícone pequeno + "Claude")

### Passo 116 — Implementar caching — mostrar insight cacheado se já gerado

**Integrar no insights.tsx**
**Detalhes:**
- Hook `useInsight(kind, date)`:
  - Query key: `['insight', kind, date]`
  - Query fn: busca em `ai_insights` WHERE user_id, kind, for_date
  - StaleTime: Infinity (insight não muda depois de gerado, a menos que explicitamente regenerado)
  - Retorna: `{ insight, isLoading, isCached }`
- Para cada card: verifica se existe insight cacheado para hoje (ou esta semana para weekly)
- Se cacheado: exibe imediatamente com badge "Gerado às 08:30"
- Se não: mostra estado "não gerado" com botão

### Passo 117 — Construir estado de loading com skeleton + animação de digitação

**Integrar no InsightCard**
**Detalhes:**
- Loading state tem duas fases:
  1. "Conectando ao Coach IA..." (~1-2s) — skeleton com shimmer
  2. Após resposta começar a chegar: efeito de texto sendo digitado (opcional — pode ser fade-in simples)
- Skeleton: 3 barras horizontais (width: 90%, 70%, 85%) com shimmer animation
- Se a chamada demorar > 8s: mostrar "Ainda analisando seus dados... isso pode levar até 30 segundos"

### Passo 118 — Construir estado de erro com retry

**Integrar no InsightCard**
**Detalhes:**
- Se `generateInsight.isError`:
  - Card com borda strain
  - Ícone de erro (⚠️)
  - Mensagem: "Não foi possível gerar a análise. Verifique sua conexão."
  - Botão "Tentar novamente" (chama `generateInsight.mutate` novamente)
  - Texto secundário: "O Coach IA está temporariamente indisponível."
- Tratamento de erros específicos:
  - Network error → mensagem de conexão
  - Timeout → "Análise muito complexa, tente novamente"
  - Rate limit → "Muitas análises em pouco tempo. Aguarde alguns minutos."

---

## PHASE 10: MVP — Health Integrations (Health Connect)

### Passo 119 — Configurar permissões do Health Connect no AndroidManifest

**Arquivo a criar/editar:** `app.json` (plugins), `android/app/src/main/AndroidManifest.xml`
**Detalhes:**
- Instalar: `npx expo install expo-health-connect`
- Em `app.json`, adicionar plugin:
  ```json
  "plugins": [
    [
      "expo-health-connect",
      {
        "healthConnect": {
          "permissions": [
            "HeartRateVariabilityRmssd",
            "RestingHeartRate",
            "SleepSession",
            "ActiveCaloriesBurned",
            "TotalCaloriesBurned",
            "Steps",
            "Distance",
            "ExerciseSession"
          ]
        }
      }
    ]
  ]
  ```
- Verificar permissões no AndroidManifest após prebuild
- Health Connect requer API level 34+ (Android 14) — configurar minSdkVersion adequado

### Passo 120 — Construir cliente Health Connect

**Arquivo a criar:** `src/features/health/healthConnect.ts`
**Detalhes:**
- Funções:
  - `initializeHealthConnect()` — verifica disponibilidade, solicita permissões
  - `hasPermissions()` — verifica se permissões foram concedidas
  - `requestPermissions()` — abre tela de permissões do Health Connect
  - `readHrv(startDate, endDate)` — lê HRV (RMSSD) no intervalo
  - `readRestingHeartRate(startDate, endDate)` — lê FCR
  - `readSleepSessions(startDate, endDate)` — lê sessões de sono com fases
  - `readActiveCalories(startDate, endDate)` — lê kcals ativas
  - `readTotalCaloriesBurned(startDate, endDate)` — lê kcals totais (para TDEE)
- Todas as funções com tratamento de erro e retry

### Passo 121 — Implementar fluxo de sincronização biométrica

**Arquivo a criar:** `src/features/health/hooks/useHealthSync.ts`
**Detalhes:**
- Hook `useHealthSync()`:
  - Estado: `isSyncing`, `lastSync`, `syncProgress`, `syncError`
  - Função `syncNow()`:
    1. Verifica permissões Health Connect
    2. Se não tem: solicita permissões (abre settings)
    3. Lê dados dos últimos 30 dias (ou desde última sincronização)
    4. Transforma dados do Health Connect → formato das tabelas Supabase
    5. Upsert em `biometric_readings` e `sleep_sessions`
    6. Atualiza `lastSync` timestamp
    7. Invalida queries do React Query para refresh da UI
  - Gatilhos:
    - Manual: botão "Sincronizar" no app
    - Automático: ao abrir o app (se última sync > 30 min)
    - Background: via `expo-task-manager`? (limitado no Expo)

### Passo 122 — Construir camada de transformação de dados

**Arquivo a criar:** `src/features/health/dataTransformer.ts`
**Detalhes:**
- Funções de transformação:
  - `transformHrv(healthConnectRecords)` → `{ hrv_ms: number, recorded_at: Date }`
  - `transformRestingHr(healthConnectRecords)` → `{ resting_hr_bpm: number, recorded_at: Date }`
  - `transformSleep(healthConnectRecords)` → `{ sleep_date, duration_min, deep_sleep_min, rem_sleep_min, light_sleep_min, awake_min, sleep_score }`
    - Mapear estágios do Health Connect para fases do VythaLab
    - Calcular sleep_score: fórmula própria ou valor do Health Connect
  - `transformActiveCalories(records)` → `{ calories_kcal: number, date: Date }`
- Função agregadora: `transformAndMerge(date)` → objeto unificado pronto para Supabase
- Tratamento: múltiplos registros no mesmo dia → pegar média ou último

### Passo 123 — Implementar indicadores de status de sincronização

**Integrar no home.tsx e profile.tsx**
**Detalhes:**
- Badge de status no topo do Dashboard:
  - "Sincronizado agora" (ready, ícone check)
  - "Sincronizado há 2h" (textSecondary)
  - "Sincronizado há 12h — Sincronize agora" (caution, tocável)
  - "Health Connect não configurado" (strain, tocável → abre settings)
- Indicador de progresso durante sync:
  - Barra de progresso slim + texto "Lendo dados de saúde..."
  - Passos: "Conectando ao Health Connect..." → "Lendo VFC..." → "Lendo FCR..." → "Lendo Sono..." → "Salvando..."
- Toast ao finalizar: "Dados sincronizados com sucesso! ✓"

### Passo 124 — Construir stub para Apple Health (futuro iOS)

**Arquivo a criar:** `src/features/health/appleHealth.ts`
**Detalhes:**
- Arquivo com funções stub que retornam dados vazios ou mock:
  - `initializeAppleHealth()` → `Promise.resolve(false)` (não disponível)
  - `readAppleHealthData()` → `Promise.resolve([])`
- Quando iOS for implementado: substituir implementação real usando `expo-healthkit` ou similar
- Detectar plataforma e usar healthConnect ou appleHealth conforme `Platform.OS`

### Passo 125 — Criar provider de dados mock para desenvolvimento

**Arquivo a criar:** `src/features/health/mockHealthData.ts`
**Detalhes:**
- Função `generateMockHealthData(days = 30)`:
  - Gera dados sintéticos realistas:
    - HRV: distribuição normal, μ=55, σ=12 (variação diária com tendências)
    - FCR: distribuição normal, μ=58, σ=5
    - Sono: duração normal μ=7.2h, σ=1.1h com fases proporcionais
    - Kcals ativas: μ=450, σ=150
  - Respeita padrões semanais (dias de treino vs descanso)
  - Retorna array de objetos no formato pós-transformado
- Usado quando Health Connect não está disponível (emulador, desenvolvimento)
- Toggle nas settings: "Usar dados simulados"

### Passo 126 — Construir tela de configurações de wearables (seção em profile)

**Integrar no profile.tsx**
**Detalhes:**
- Seção "Dispositivos e Wearables":
  - Card Health Connect:
    - Status: "Conectado" (ready) / "Não configurado" (textMuted) / "Permissão negada" (strain)
    - Botão "Gerenciar permissões" → abre configurações do Health Connect
    - Última sincronização: timestamp
    - Dados disponíveis: lista de tipos de dados com check/não-check
  - Card Apple Health (stub):
    - Status: "Disponível apenas para iOS"
    - Badge "Em breve"
  - Card BLE:
    - Status: "Nenhum sensor pareado" / "Polar H10 conectado"
    - Botão "Parear sensor" → navega para `ble-pair.tsx`
  - Card Mock Data (dev only):
    - Toggle "Usar dados simulados"
    - Badge "Desenvolvimento"

---

## PHASE 11: MVP — Polish & Cross-cutting Concerns

### Passo 127 — Construir (app)/_layout.tsx com Tab Navigator

**Arquivo a criar:** `app/(app)/_layout.tsx`
**Detalhes:**
- Tab navigator com 5 abas:
  1. Início (home.tsx) — ícone: casa
  2. Recuperação (recovery.tsx) — ícone: coração/batimento
  3. Treinar (train.tsx) — ícone: haltere
  4. Insights (insights.tsx) — ícone: lâmpada/cérebro
  5. Perfil (profile.tsx) — ícone: pessoa
- Estilização:
  - Fundo da tab bar: `colors.surface` com glassmorphism (blur + border-top sutil)
  - Ícones ativos: `colors.violet`
  - Ícones inativos: `colors.textMuted`
  - Labels em variant="caption" (10px)
  - Sem badge por enquanto
- Animações: transição suave entre tabs (fade)

### Passo 128 — Construir tela profile.tsx

**Arquivo a criar:** `app/(app)/profile.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Perfil"
- Seção 1: Card do usuário
  - Nome, email, objetivo primário (Badge)
  - Dados corporais: peso, altura, idade calculada do DOB
  - Botão "Editar Perfil" → tela de edição (inline ou modal)
- Seção 2: Wearables & Integrações (conforme passo 126)
- Seção 3: Assinatura
  - Status: "Gratuito" / "Premium" / "Ultra"
  - Botão "Gerenciar Assinatura"
- Seção 4: Configurações
  - Unidades (métrico / imperial)
  - Notificações (toggle)
  - Mock data (toggle, dev only)
  - Tema (apenas dark por enquanto)
- Seção 5: Dados & Privacidade
  - "Exportar meus dados"
  - "Política de Privacidade"
  - "Termos de Serviço"
  - "Excluir Conta" (com dupla confirmação)
- Footer: Botão "Sair" (logout)

### Passo 129 — Implementar camada de dados offline-first

**Arquivo a criar:** `src/lib/offline-persister.ts`
**Detalhes:**
- Configurar persistência do React Query:
  - `createAsyncStoragePersister` usando `AsyncStorage` como storage
  - `persistQueryClient` com:
    - `maxAge: 24 * 60 * 60 * 1000` (24 horas)
    - `buster: APP_VERSION` (invalidar cache em novas versões)
- Configurar no `QueryProvider` (passo 6):
  - `QueryClient` com `defaultOptions.queries.networkMode: 'offlineFirst'`
  - Dados são servidos do cache primeiro, depois revalidados em background
- Zustand stores com `persist` middleware:
  - `auth.store`: sessão, user (NÃO persiste tokens sensíveis — Supabase gerencia)
  - `health.store`: lastSync, syncInProgress
  - `ble.store`: lastConnectedDevice (device ID apenas)
  - `workoutSession.store`: sessão ativa (para recuperar se app fechar durante treino)

### Passo 130 — Configurar error boundaries por tela

**Arquivo a criar:** `src/design/components/ErrorBoundary.tsx`
**Detalhes:**
- Componente `ErrorBoundary`:
  - Class component com `componentDidCatch(error, errorInfo)`
  - Estado: `hasError`, `error`
  - Renderiza fallback UI:
    - GlassCard centralizado
    - Ícone ⚠️
    - "Algo deu errado"
    - Mensagem do erro (em development) ou mensagem genérica (produção)
    - Botão "Tentar novamente" (reseta estado)
    - Botão "Voltar ao início"
- Envolver cada tela com ErrorBoundary:
  - No `(app)/_layout.tsx`, cada Stack.Screen pode ter seu próprio error boundary
  - Ou criar HOC `withErrorBoundary(Screen)`

### Passo 131 — Construir indicador de status de rede

**Arquivo a criar:** `src/design/components/NetworkBanner.tsx`
**Detalhes:**
- Hook `useNetworkStatus()`:
  - Usa `@react-native-community/netinfo` para monitorar conectividade
  - Estado: `isConnected`, `isInternetReachable`
- Componente `NetworkBanner`:
  - Renderiza banner no topo da tela quando offline:
    - Fundo strain com opacidade 0.9
    - Texto: "Sem conexão com a internet. Dados serão sincronizados quando reconectar."
    - Ícone wifi-off
    - Altura: 40px, animado (slide-down quando offline, slide-up quando reconectar)
  - Posicionado absolutamente, acima de tudo (z-index máximo)

### Passo 132 — Implementar ícone do app + splash screen

**Assets a criar:** `assets/icon.png`, `assets/splash.png`, `assets/adaptive-icon.png`
**Detalhes:**
- Criar ou gerar ícone do app: hexágono estilizado (⬡) com gradiente violeta → cyan, fundo void
- Especificações Android:
  - icon: 1024×1024 px (foreground), 1024×1024 px (background)
  - adaptive-icon: foreground + background layers
- Splash screen:
  - Fundo: `#09090B` (void)
  - Logo centralizado
  - Sem texto (minimalista)
- Configurar no `app.json`:
  ```json
  "icon": "./assets/icon.png",
  "splash": {
    "image": "./assets/splash.png",
    "resizeMode": "contain",
    "backgroundColor": "#09090B"
  },
  "android": {
    "adaptiveIcon": {
      "foregroundImage": "./assets/adaptive-icon.png",
      "backgroundColor": "#09090B"
    }
  }
  ```

### Passo 133 — Construir tela de carregamento / entry point

**Arquivo a editar:** `app/_layout.tsx`, `app/index.tsx`
**Detalhes:**
- `app/index.tsx`:
  - Tela de splash inicial enquanto verifica autenticação
  - Animação do logo com Moti (fade-in + scale)
  - Após verificação: redireciona para (auth) ou (app)
- `app/_layout.tsx`:
  - Carregar fontes (Inter) com `expo-font`
  - Manter splash screen nativa até fontes carregarem
  - Verificar sessão Supabase
  - Configurar React Query online manager

### Passo 134 — Teste end-to-end do MVP

**Tarefa de QA manual**
**Detalhes:**
- Fluxos a testar:
  1. Onboarding completo: sign-up → onboarding → home
  2. Login/logout: sign-out → sign-in → sessão restaurada
  3. Dashboard: carregar dados mock, verificar RingScore, vitais, Coach card
  4. Recuperação: gráficos de HRV/FCR, fatores, heatmap drill-down
  5. Recovery Timeline: animação, cards, notas causais
  6. Treino: criar treino livre, adicionar exercícios, registrar sets, timer descanso, concluir
  7. Ficha: criar ficha, iniciar treino por ficha, verificar coluna "Anterior"
  8. Corrida: iniciar, pausar, retomar, encerrar, ver resumo
  9. Insights: gerar daily_brief, 4 análises, verificar cache
  10. Health Connect: mock sync, verificar dados no dashboard
- Dispositivos de teste:
  - Android 14+ (saudável)
  - Android 12-13 (compatibilidade)
  - Emulador com mock data

---

## PHASE 12: V2 — Adaptive Readiness Engine

### Passo 135 — Implementar cálculo de baselines dinâmicos (30/60/90 dias)

**Arquivo a criar:** `src/features/recovery/baselines.ts`
**Detalhes:**
- Função `calculateBaselines(userId, windowDays)`:
  - Busca `biometric_readings` e `sleep_sessions` da janela especificada
  - Calcula:
    - `hrvBaseline`: média do HRV na janela
    - `rhrBaseline`: média do FCR na janela
    - `sleepBaseline`: média da duração de sono
    - `hrvStdDev`: desvio padrão do HRV (para anomaly detection)
    - `rhrStdDev`: desvio padrão do FCR
  - Retorna objeto com baselines de 30, 60 e 90 dias
- Comparação: mostra evolução dos baselines (30d vs 60d vs 90d) — "Seu baseline de VFC melhorou 4ms nos últimos 60 dias"

### Passo 136 — Construir pesos biométricos adaptativos

**Arquivo a criar:** `src/features/recovery/adaptiveWeights.ts`
**Detalhes:**
- Sistema de pesos que aprende com feedback:
  - Pesos iniciais: HRV 40%, FCR 35%, Sono 25%
  - Quando usuário reporta bem-estar (emoji check-in), sistema ajusta:
    - Se HRV está bom mas usuário se sente mal → reduz peso do HRV levemente, aumenta outros
  - Algoritmo: média ponderada exponencial (EWMA) dos pesos com fator de aprendizado α=0.1
  - Pesos são persistidos no `profiles.metadata` ou tabela separada
- Visualização: "Pesos calibrados para você: VFC 42%, FCR 33%, Sono 25%"

### Passo 137 — Implementar detecção de assinaturas fisiológicas individuais

**Arquivo a criar:** `src/utils/patterns.ts`
**Detalhes:**
- Função `detectIndividualPattern(userId)`:
  - Analisa séries temporais de HRV, FCR, sono
  - Detecta padrões recorrentes:
    - "HRV cai às segundas-feiras" (efeito weekend)
    - "FCR sobe após treinos de perna"
    - "Sono pior após refeições tardias"
    - "HRV mais alto em dias de descanso ativo"
  - Usa: análise de Fourier para periodicidade, correlação cruzada entre sinais
  - Retorna lista de "assinaturas" com confidence scores
- Exibir no recovery: "Padrões identificados no seu corpo" com lista de descobertas

### Passo 138 — Construir anomaly detection com explicabilidade

**Arquivo a editar:** `src/utils/readiness.ts`
**Detalhes:**
- Função `detectAnomalies(recentReadings, baselines)`:
  - Para cada métrica: calcula z-score = (valor - baseline) / stdDev
  - Se |z-score| > 2.0 → anomalia detectada
  - Gera explicação: "VFC 42ms está 2.3 desvios-padrão abaixo do seu basal de 55ms. Isso ocorre em ~2% dos seus dias."
  - Classifica severidade: leve (2.0-2.5), moderada (2.5-3.0), severa (>3.0)
  - Contexto adicional: "Isso já ocorreu 4 vezes nos últimos 90 dias, geralmente após treinos intensos de perna"
- Salvar resultado em `recovery_scores.anomaly_detected` e `recovery_scores.anomaly_detail`

### Passo 139 — Implementar confidence scoring por input biométrico

**Arquivo a editar:** `src/utils/readiness.ts`
**Detalhes:**
- Função `calculateConfidence(biometricInputs)`:
  - Para cada dado biométrico, avalia qualidade:
    - HRV de health connect (confiança 0.9) vs manual (0.5)
    - Sono com fases (0.9) vs apenas duração (0.5)
    - Dados de hoje (0.9) vs dados de ontem usados como proxy (0.3)
    - Quantidade de dias na janela (30+ dias = 0.9, < 7 dias = 0.4)
  - Confidence score final: média ponderada das confianças por peso do fator
- Exibir no score de prontidão: "Confiança: 87%" com indicador visual

### Passo 140 — Criar utilitário de computation de baselines

**Refatorar src/features/recovery/baselines.ts**
**Detalhes:**
- Adicionar funções:
  - `compareBaselines(current, historical)` → delta e tendência
  - `baselineTrendChart(baselines30d, baseline60d, baseline90d)` → dados para gráfico
  - `getPopulationReference(metric, age, sex)` → valores de referência populacionais (Nunan 2010, Ohayon 2004)

### Passo 141 — Criar utilitário de detecção de assinaturas

**Refatorar src/utils/patterns.ts**
**Detalhes:**
- Extrair lógica de detecção de padrões para módulo reutilizável
- Adicionar testes unitários com dados sintéticos

### Passo 142 — Construir gráficos de comparação de baselines

**Integrar no recovery.tsx**
**Detalhes:**
- Card "Evolução dos Baselines":
  - Gráfico de linhas: HRV baseline 30d, 60d, 90d (3 linhas: violet, cyan, teal)
  - Gráfico de linhas: FCR baseline 30d, 60d, 90d
  - Interpretação: "Seu baseline de VFC melhorou 8% nos últimos 90 dias"
  - Comparação com população: "Sua VFC está no percentil 72 para sua idade"

---

## PHASE 13: V2 — Coach IA Persistente (coach.tsx)

### Passo 143 — Construir modal coach.tsx com interface de chat

**Arquivo a criar:** `app/coach.tsx`
**Detalhes:**
- Tela modal com apresentação similar a chat app
- Layout:
  - Header: "Coach IA" + Badge "Claude" + botão fechar
  - Corpo: FlatList invertida de mensagens
  - Footer: barra de input (GlassCard com blur) com TextInput + botão enviar
- Mensagens:
  - Usuário: alinhado à direita, fundo violet (opacidade 0.2), texto branco, borderRadius lg
  - Coach: alinhado à esquerda, fundo surface, texto branco, borderRadius lg, ícone Claude
  - Loading: bolha de digitação (3 pontos animados) enquanto espera resposta
- Input bar:
  - TextInput com placeholder "Pergunte algo sobre sua fisiologia..."
  - Botão enviar (ícone seta) com cor violet quando texto preenchido
  - Suporte a múltiplas linhas (expansível)

### Passo 144 — Implementar context builder pipeline

**Arquivo a criar:** `src/features/coach/contextBuilder.ts`
**Detalhes:**
- Função `buildCoachContext(userId)`:
  - Busca e compila:
    1. User profile (nome, objetivo, injury history, experiência)
    2. Biometrics window (últimos 7-30 dias, adaptativo por complexidade da pergunta)
    3. Recent events: workouts (3d), meals (3d), sleep (3d)
    4. Active protocols: biohacking, supplements
    5. Goals ativos e progresso
    6. Padrões detectados (correlations, signatures)
  - Retorna objeto de contexto formatado para o prompt do Claude
- Otimização: cache do contexto por 5 minutos (evita refetch excessivo ao conversar)

### Passo 145 — Implementar sistema de memória do usuário

**Arquivo a criar:** `src/features/coach/userMemory.ts`
**Detalhes:**
- Sistema de memória que cresce com o usuário:
  - Armazenado em `profiles.metadata` ou `ai_insights` com kind='memory'
  - Estrutura:
    ```typescript
    {
      recentTopics: string[],      // últimos 5 tópicos discutidos
      userPreferences: {},         // preferências expressas pelo usuário
      coachObservations: string[], // observações do coach sobre o usuário
      keyMetricsTracked: {},       // métricas que o coach está acompanhando
      lastInteraction: Date,
      interactionCount: number,
    }
    ```
  - Atualizado a cada interação significativa
  - Usado para personalizar respostas: "Como conversamos na semana passada sobre seu joelho..."

### Passo 146 — Construir pipeline de sumarização longitudinal

**Integrar na edge function coach-chat**
**Detalhes:**
- Quando histórico da conversa atinge 20+ mensagens:
  - Gerar resumo das interações anteriores (via Claude, prompt separado)
  - Resumo substitui mensagens antigas no contexto (reduz tokens)
  - Mantém informações-chave: decisões, insights, preocupações
- Resumo é armazenado em `ai_insights` com kind='conversation_summary'
- Próximas conversas incluem o resumo no system prompt

### Passo 147 — Implementar continuidade de contexto entre sessões

**Integrar no coach.tsx**
**Detalhes:**
- Ao abrir o chat:
  - Carregar último resumo de conversa (ai_insights kind='conversation_summary')
  - Carregar últimas 5 mensagens trocadas (ai_insights kind='coach_chat', últimas 5)
  - Coach inicia com saudação contextual: "Bom dia, Giovanni! Sua prontidão hoje está 72 — 8% acima do basal..."
- Se última interação foi há mais de 7 dias:
  - Coach faz reintrodução suave: "Faz uma semana desde nossa última conversa. Vi que sua VFC..."

### Passo 148 — Construir mensagens proativas do Coach

**Integrar no dashboard (home.tsx)**
**Detalhes:**
- Baseado em gatilhos (via proactive-insights-cron ou client-side):
  - "Notei que sua VFC caiu 15% após o treino de ontem. Quer conversar sobre recuperação?"
  - "Sua prontidão está em 88 hoje — excelente dia para um treino intenso!"
  - "Você dormiu apenas 5.5h na última noite. Isso pode afetar sua recuperação."
- Exibidas como card no dashboard (substitui ou complementa o daily_brief)
- Toque → abre coach.tsx com pergunta contextual pré-preenchida

### Passo 149 — Implementar recomendações adaptativas por objetivo

**Integrar na edge function coach-chat**
**Detalhes:**
- Incluir objetivo primário do usuário no system prompt
- Coach adapta recomendações baseado no objetivo:
  - Perda de gordura: foco em déficit calórico, NEAT, consistência
  - Ganho de massa: foco em volume, progressão de carga, superávit proteico
  - Recomposição: foco em qualidade nutricional, treino de força, sono
  - Performance: foco em periodização, recuperação, métricas específicas
  - Manutenção: foco em consistência, prevenção de lesões

### Passo 150 — Construir UI do chat: bolhas, indicador de digitação, badge Claude

**Integrar no coach.tsx**
**Detalhes:**
- Componente `ChatBubble`:
  - Props: `role` (user | coach), `content`, `timestamp`
  - User bubble: fundo `colors.violet` opacidade 0.2, border violet opacidade 0.3, align right
  - Coach bubble: fundo `colors.surface`, border `colors.border`, align left
  - Ambos: borderRadius lg, padding base, maxWidth 80%
- Componente `TypingIndicator`:
  - 3 dots animados (scale pulsante sequencial, 300ms stagger)
  - "Coach está analisando seus dados..."
- Claude badge em cada mensagem do coach:
  - Pequeno ícone + "Claude" no canto inferior direito da bolha

### Passo 151 — Implementar integração com edge function coach-chat

**Arquivo a criar:** `src/features/coach/hooks/useCoachChat.ts`
**Detalhes:**
- Hook `useCoachChat()`:
  - Estado: `messages[]`, `isLoading`, `error`
  - Função `sendMessage(text)`:
    1. Adiciona mensagem do usuário ao estado local
    2. Seta `isLoading = true`
    3. Chama `supabase.functions.invoke('coach-chat', { body: { message, history: last10Messages } })`
    4. Adiciona resposta do coach ao estado local
    5. Seta `isLoading = false`
  - Histórico local: mantido em Zustand store `coach.store` com persist
  - Tratamento de erro: exibe mensagem de erro como bolha do sistema
  - Opção "Limpar conversa" (reseta histórico local — memória longitudinal permanece)

### Passo 152 — Construir sistema de personalidade do coach

**Integrar na edge function coach-chat**
**Detalhes:**
- System prompt define personalidade:
  - Tom: encorajador, científico, direto
  - Estilo: usa metáforas fisiológicas, evita jargão excessivo, explica conceitos
  - Comportamento: proativo (sugere ações), humilde (admite quando não sabe), celebratório (comemora conquistas)
  - Memória: referencia conversas passadas, lembra preferências
  - Idioma: pt-BR natural, com termos técnicos quando apropriado
- Exemplo de personalidade: "Você é um coach de fisiologia do exercício com 15 anos de experiência, especializado em análise de dados biométricos. Você fala português brasileiro natural, usa linguagem acessível mas precisa, e trata cada atleta como um indivíduo único."

---

## PHASE 14: V2 — Strain Engine

### Passo 153 — Construir integração com tabela strain_sessions

**Arquivo a criar:** `src/features/strain/strainCalculator.ts`
**Detalhes:**
- Função `calculateAndSaveStrain(sessionType, sessionId)`:
  - Chamada após completar workout ou run
  - Calcula strain components
  - INSERT em `strain_sessions`
- Trigger no Supabase? Ou client-side?
  - Melhor client-side pós-salvamento do workout/run, pois precisa dos dados detalhados

### Passo 154 — Implementar cálculo de strain cardiovascular

**Arquivo a editar:** `src/features/strain/strainCalculator.ts`
**Detalhes:**
- Função `calculateCardiovascularStrain(run, heartRateZones?)`:
  - Se run com GPS:
    - Zonas de FC: Z1 (50-60%), Z2 (60-70%), Z3 (70-80%), Z4 (80-90%), Z5 (90-100%)
    - Strain = Σ(zona_fator × tempo_na_zona) / tempo_total × 100
    - Pesos: Z1=0.1, Z2=0.3, Z3=0.5, Z4=0.7, Z5=1.0
  - Se workout sem FC:
    - Estimativa por duração e intensidade percebida (RPE médio)
    - Strain = (duração_min / 120) × (RPE_médio / 10) × 100, cap em 100
  - Considera também: volume de corrida semanal, tendência de aumento
- Retorna score 0-100

### Passo 155 — Implementar cálculo de strain muscular

**Arquivo a editar:** `src/features/strain/strainCalculator.ts`
**Detalhes:**
- Função `calculateMuscularStrain(workout)`:
  - Para cada exercício:
    - Volume load = Σ(peso × reps) para todos os sets
    - Intensidade relativa = peso / 1RM estimado (ou % do máximo histórico)
    - Fator de grupo muscular: pernas 1.0, costas 0.9, peito 0.8, ombros 0.7, braços 0.5, core 0.4
    - Strain do exercício = volume_load × intensidade × fator_grupo
  - Strain total = Σ(strain_exercícios) normalizado para 0-100
  - Normalização: strain_total / (volume_load_max_histórico) × 100
- Retorna score 0-100

### Passo 156 — Construir estimador de fadiga do sistema nervoso

**Arquivo a editar:** `src/features/strain/strainCalculator.ts`
**Detalhes:**
- Função `estimateNervousFatigue(workout, recentStrain)`:
  - Baseado em:
    - Intensidade > 85% 1RM em exercícios compostos (agachamento, deadlift, supino) → alto impacto SNC
    - Volume total de sets de alta intensidade
    - Proximidade à falha (RPE > 9)
    - Frequência de treinos pesados nos últimos 7 dias
  - Fórmula: combinação ponderada → 0-100
  - Fadiga SNC tem decaimento mais lento que fadiga muscular (48-72h vs 24-48h)
- Retorna score 0-100

### Passo 157 — Construir display de balanço strain vs recuperação

**Integrar no recovery.tsx**
**Detalhes:**
- Card "Balanço Strain × Recuperação":
  - Visualização de balança:
    - Lado esquerdo: Strain (cardiovascular + muscular)
    - Lado direito: Recuperação (readiness score)
  - Indicador: "Balanço Positivo" (recuperação > strain, ready) / "Equilibrado" (caution) / "Déficit" (strain, risco)
  - Gráfico empilhado dos últimos 7 dias: strain (barras strain) vs recovery (linha ready)
  - Texto interpretativo: "Sua recuperação está superando o strain aplicado. Pode aumentar carga."

### Passo 158 — Implementar visualização de histórico de strain

**Integrar no recovery.tsx**
**Detalhes:**
- Card "Histórico de Strain":
  - Gráfico de barras empilhadas (7 dias):
    - Strain cardiovascular (cor magenta)
    - Strain muscular (cor violet)
    - Sobreposição: linha de readiness score (cor ready)
  - Toque em barra → BottomSheet com breakdown do dia

### Passo 159 — Construir breakdown de strain por workout/run

**Integrar no BottomSheet do heatmap/strain**
**Detalhes:**
- Para cada dia com strain:
  - Fonte: workout (com exercícios e volume) ou run (com distância e pace)
  - Breakdown numérico: cardiovascular X, muscular Y, SNC Z
  - Comparação: "12% acima da sua média semanal"
  - Recomendação: "Strain elevado — priorize sono e nutrição hoje"

---

## PHASE 15: V2 — Overtraining Detection

### Passo 160 — Construir score de fadiga acumulada

**Arquivo a criar:** `src/features/recovery/fatigueScore.ts`
**Detalhes:**
- Função `calculateFatigueScore(userId)`:
  - Componentes (todos 0-100, combinados com pesos):
    1. Strain acumulado 7 dias (peso 0.30)
    2. Queda de HRV vs baseline 30d (peso 0.25)
    3. Aumento de FCR vs baseline 30d (peso 0.20)
    4. Déficit de sono acumulado 7d (peso 0.15)
    5. Fadiga SNC (peso 0.10)
  - Fórmula: weighted sum, cap em 100
  - Interpretação: 0-30 Recuperado, 31-60 Leve fadiga, 61-80 Fadiga alta, 81-100 Risco
- Atualizado diariamente (via daily-cron ou on-demand)

### Passo 161 — Implementar detecção de overreaching

**Arquivo a editar:** `src/features/recovery/fatigueScore.ts`
**Detalhes:**
- Função `detectOverreaching(userId)`:
  - Critérios (todos devem ser verdadeiros):
    1. Fatigue score > 70
    2. HRV abaixo do baseline por 3+ dias consecutivos
    3. FCR acima do baseline por 3+ dias consecutivos
    4. Readiness score em tendência de queda (3+ dias)
    5. Strain mantido ou aumentado na última semana
  - Se detectado: flag `overreaching_risk = true`
  - Níveis: Functional Overreaching (FOR), Non-Functional Overreaching (NFOR)
- Salvar em `recovery_scores` metadata ou campo dedicado

### Passo 162 — Construir alertas inteligentes preventivos

**Integrar no home.tsx e recovery.tsx**
**Detalhes:**
- Card de alerta no dashboard (quando aplicável):
  - Amarelo (FOR): "Seu corpo está mostrando sinais de fadiga acumulada. Considere 1-2 dias de treino leve."
  - Vermelho (NFOR): "Risco de overtraining detectado. Recomendamos uma pausa de 3-5 dias."
  - Com mini-gráfico de tendência (HRV caindo, FCR subindo)
- Alerta também no recovery.tsx (seção de destaque)
- Ações sugeridas:
  - "Ajustar metas automaticamente?" → reduz metas em 40%
  - "Agendar deload" → sugere período
  - "Falar com Coach" → abre coach.tsx com pergunta contextual

### Passo 163 — Implementar sugestões automáticas de deload

**Arquivo a criar:** `src/features/recovery/deloadAdvisor.ts`
**Detalhes:**
- Função `suggestDeload(userId)`:
  - Critérios para sugerir:
    - 6+ semanas desde último deload (ou início dos registros)
    - Fatigue score > 70
    - Sinais de overreaching
    - Queda de performance (volume total caindo apesar de esforço mantido)
  - Sugestão personalizada:
    - Duração: 3, 5 ou 7 dias
    - Tipo: redução de volume (50-60%), manutenção de intensidade (80-85%)
    - Atividades alternativas: caminhada, yoga, mobilidade
    - Data sugerida para retorno gradual
- Exibido como card "Plano de Deload Recomendado"

### Passo 164 — Construir componente de gauge de risco de overtraining

**Integrar no recovery.tsx**
**Detalhes:**
- Componente `OvertrainingGauge`:
  - Gauge semicircular similar a medidor de combustível
  - Zonas coloridas: Verde (0-30), Amarelo (31-60), Laranja (61-80), Vermelho (81-100)
  - Ponteiro animado (Moti rotation) apontando para score atual
  - Label abaixo: "Risco de Overtraining: Baixo / Moderado / Alto / Crítico"
  - Badge: "FOR detectado" ou "NFOR detectado" quando aplicável
  - Última atualização: timestamp

### Passo 165 — Integrar com Proactive Insights Engine

**Conectar com gatilhos do passo 257**
**Detalhes:**
- Quando overreaching/Overtraining detectado:
  - Dispara trigger "overtraining_risk" no proactive-insights-cron
  - Push notification: "⚠️ Sinais de overtraining detectados. Recomendamos reduzir a carga esta semana."
  - Deep-link: `recovery.tsx#overtraining`
- Cooldown: 6 horas entre notificações de overtraining

---

## PHASE 16: V3 — Prediction Engine

### Passo 166 — Construir integração com tabela predictions

**Arquivo a criar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Função `generatePredictions(userId)`:
  - Chamada diariamente (via daily-cron ou on-demand)
  - Gera previsões para próximos 7 dias
  - Salva em `predictions` table (upsert por user_id, prediction_date, prediction_type)
- Tipos de predição:
  - `readiness`: score de prontidão previsto
  - `fatigue`: nível de fadiga previsto
  - `injury_risk`: probabilidade de lesão (0-1)
  - `performance_peak`: probabilidade de pico de performance

### Passo 167 — Implementar previsão de prontidão (3-7 dias)

**Arquivo a editar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Modelo de previsão:
  - Baseline: média móvel dos últimos 7 dias
  - Tendência: slope da regressão linear dos últimos 14 dias
  - Sazonalidade semanal: padrão de dias da semana (ex: recovery cai às segundas)
  - Fatores de impacto: workouts planejados, strain previsto, sono estimado
  - Fórmula: `readiness_t = baseline + trend × t + weekday_adjustment_t - planned_strain_impact_t`
- Intervalo de confiança:
  - Baseado no RMSE do modelo nos últimos 30 dias
  - CI 80%: ±1.28 × RMSE
- Previsão para 1, 3, 5 e 7 dias à frente

### Passo 168 — Construir modelo de previsão de risco de lesão

**Arquivo a editar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Modelo de risco de lesão:
  - Fatores de risco:
    1. Aumento rápido de carga (volume semanal > 150% da média 4 semanas) — peso 0.30
    2. Fadiga acumulada alta (fatigue score > 70) — peso 0.25
    3. Sono insuficiente (média 7d < 6h) — peso 0.20
    4. Histórico de lesões (do profile) — peso 0.15
    5. Assimetria de strain (muscular vs cardiovascular muito desbalanceado) — peso 0.10
  - Score: soma ponderada → probabilidade 0-1
  - Classificação: Baixo (<0.2), Moderado (0.2-0.4), Alto (0.4-0.6), Muito Alto (>0.6)

### Passo 169 — Implementar detecção de janelas ideais de treino

**Arquivo a editar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Função `findOptimalTrainingWindows(predictions)`:
  - Analisa previsões de prontidão e pico de performance
  - Identifica dias com readiness > 75 e injury_risk < 0.2
  - Sugere tipo de treino: "Dia ideal para treino intenso" ou "Dia para treino leve/recuperação"
  - Output: array de { date, readiness_predicted, recommendation }

### Passo 170 — Construir previsão de picos fisiológicos

**Arquivo a editar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Função `predictPeakDays(predictions)`:
  - Identifica dias com readiness > 85 (potencial pico)
  - Valida com: HRV previsto alto, FCR previsto baixo, sono previsto bom
  - Confidence: baseado na acurácia histórica das previsões
  - Output: "Pico fisiológico previsto para Quinta-feira (confiança: 72%)"

### Passo 171 — Implementar forecasting probabilístico com intervalos de confiança

**Arquivo a editar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Para cada previsão pontual, calcular intervalo de confiança:
  - Usar erros históricos do modelo
  - CI 50%, 80%, 95%
- Armazenar em `predictions.confidence_lower` e `predictions.confidence_upper`
- Exibir nos gráficos como banda de confiança (área sombreada ao redor da linha de previsão)

### Passo 172 — Construir visualização de previsão (GlowLineChart com bandas)

**Integrar no recovery.tsx (substituir placeholder do passo 87)**
**Detalhes:**
- Gráfico de previsão de 7 dias:
  - Linha sólida: readiness real (últimos 7 dias)
  - Linha tracejada: readiness previsto (próximos 7 dias)
  - Área sombreada (opacidade 0.1): intervalo de confiança 80%
  - Gradiente de cor: linha vai de cyan (real) → violet (previsão próxima) → textMuted (previsão distante)
- Pontos de destaque:
  - Círculo ready nos picos previstos
  - Círculo strain nos vales previstos
- Legendas: "Previsto", "Intervalo de Confiança 80%"
- Tooltip ao tocar em ponto futuro: "Prontidão prevista: 78 (CI: 71-85)"

### Passo 173 — Implementar loop de feedback de acurácia

**Arquivo a editar:** `src/features/predictions/predictionEngine.ts`
**Detalhes:**
- Função `evaluatePredictionAccuracy()`:
  - Roda diariamente (ou semanalmente)
  - Busca previsões passadas cujo `prediction_date <= hoje`
  - Compara `predicted_value` com `actual_value` (do recovery_score real)
  - Calcula métricas de erro: MAE, RMSE, MAPE
  - Atualiza `predictions.was_accurate` e `predictions.actual_value`
- Usado para calibrar o modelo (ajustar pesos, melhorar confiança)
- Exibir acurácia para o usuário: "Previsões com 82% de acurácia nos últimos 30 dias"

---

## PHASE 17: V3 — Correlation Engine

### Passo 174 — Construir engine de auto-discovery de correlações

**Arquivo a criar:** `src/features/correlations/correlationEngine.ts`
**Detalhes:**
- Função `discoverCorrelations(userId)`:
  - Varre todos os pares de sinais fisiológicos disponíveis:
    - HRV × álcool, HRV × treino intenso, HRV × sono
    - FCR × cafeína, FCR × estresse (via check-in)
    - Sono × refeição tardia, Sono × treino noturno
    - Peso × ingestão calórica, Gordura corporal × recuperação
    - etc.
  - Para cada par: calcula correlação de Pearson/Spearman
  - Requer mínimo de 10 data points pareados
  - Filtra por significância estatística (p < 0.05)
  - Ordena por força da correlação (|r| mais alto primeiro)

### Passo 175 — Implementar motor estatístico com confidence scores

**Arquivo a editar:** `src/features/correlations/correlationEngine.ts`
**Detalhes:**
- Para cada correlação descoberta:
  - Coeficiente de correlação (r): -1 a 1
  - p-value: significância estatística
  - Confidence score: combinação de |r| e (1 - p-value), normalizado 0-1
  - Sample size (n): quanto maior, mais confiável
  - Classification:
    - Forte: |r| > 0.7, p < 0.01
    - Moderada: |r| > 0.4, p < 0.05
    - Fraca: |r| > 0.2, p < 0.10
    - Insignificante: otherwise

### Passo 176 — Construir detector de correlações cross-domain

**Arquivo a editar:** `src/features/correlations/correlationEngine.ts`
**Detalhes:**
- Pares de domínios cruzados a testar:
  - Nutrição × HRV: cada tipo de alimento/refeição × HRV do dia seguinte
  - Álcool × HRV: dias com álcool vs HRV seguinte
  - Nutrição × Sono: macros × qualidade do sono
  - Treino × Sono: intensidade do treino × sono da noite seguinte
  - Hidratação × Recuperação: água ingerida × readiness score
  - Cafeína × Sono: cafeína após 16h × qualidade do sono
  - Suplementos × Performance: creatina, beta-alanina, etc. × volume de treino
- Resultados salvos em `ai_insights` com kind='correlation'

### Passo 177 — Implementar validação longitudinal de correlações

**Arquivo a editar:** `src/features/correlations/correlationEngine.ts`
**Detalhes:**
- Função `validateCorrelations(userId)`:
  - Para correlações previamente descobertas:
    - Recalcula com dados mais recentes (últimos 30 dias)
    - Compara r antigo vs r novo
    - Se correlação se mantém: aumenta confidence
    - Se correlação enfraquece: reduz confidence, eventualmente remove
  - Correlações consistentes por 60+ dias são "validadas"
  - Correlações que desaparecem são marcadas como "não mais significativas"

### Passo 178 — Construir cards de insight de correlação

**Integrar no insights.tsx ou nova seção no recovery.tsx**
**Detalhes:**
- Card "Descobertas Fisiológicas":
  - Lista de correlações encontradas, cada uma em um GlassCard compacto:
    - Título: "Sua VFC cai ~12% após consumo de álcool"
    - Cor: strain (correlação negativa) ou ready (correlação positiva)
    - Detalhes: r = -0.68, p < 0.01, baseado em 15 observações
    - Badge: "Forte" / "Moderada"
    - Mini-gráfico: scatter plot dos dois sinais (linha de tendência)
  - Se nenhuma correlação significativa: "Ainda coletando dados para descobrir padrões. Continue registrando!"

### Passo 179 — Construir visualização de drill-down de correlação

**Integrar via BottomSheet ao tocar no card de correlação**
**Detalhes:**
- BottomSheet com:
  - Scatter plot completo (react-native-gifted-charts)
  - Linha de regressão
  - Estatísticas detalhadas: r, r², p-value, n, equação da reta
  - Interpretação em linguagem natural (pt-BR)
  - Timeline: quando a correlação foi mais forte/fraca
  - Sugestão: "Reduzir álcool para 2x/semana pode melhorar sua VFC em ~8%"

### Passo 180 — Implementar visualização de timeline de correlação

**Integrar no BottomSheet**
**Detalhes:**
- Gráfico de timeline mostrando evolução da força da correlação ao longo do tempo
- Eixo X: semanas, Eixo Y: coeficiente de correlação
- Linha de tendência: correlação fortalecendo ou enfraquecendo?
- Anotações: "Você reduziu álcool em março — correlação enfraqueceu"

---

## PHASE 18: V3 — Nutrição & Metabolismo (nutrition.tsx)

### Passo 181 — Construir layout da tela nutrition.tsx

**Arquivo a criar:** `app/(app)/nutrition.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Nutrição" + data
- Seção 1: Card de metas diárias (macros)
- Seção 2: Registro rápido de refeição (input de texto + botão câmera)
- Seção 3: Lista de refeições do dia
- Seção 4: Card de hidratação
- Seção 5: Card de suplementos
- Seção 6: Gráficos de tendência (calorias, macros ao longo da semana)
- FAB: "+" para adicionar refeição

### Passo 182 — Implementar registro de refeições por linguagem natural

**Arquivo a criar:** `src/features/nutrition/hooks/useMealLogger.ts`
**Detalhes:**
- Componente `MealLogInput`:
  - TextInput: "Descreva sua refeição... (ex: 200g peito de frango + 100g arroz)"
  - Botão "Analisar com IA" → chama edge function (ou parse local) para estimar macros
  - Resultado: card com breakdown de calorias, proteína, carbs, gordura
  - Stepper para ajustar porção (×0.5, ×1, ×1.5, ×2)
  - Botão "Registrar" → salva em nutrition_logs
- Hook `useParseMeal(description)`:
  - `useMutation` chamando edge function ou API de parsing
  - Retorna estimativa de macros
  - Cache: refeições similares já parseadas

### Passo 183 — Construir scanner de código de barras

**Arquivo a criar:** `src/features/nutrition/components/BarcodeScanner.tsx`
**Detalhes:**
- Instalar: `npx expo install expo-camera expo-barcode-scanner`
- Componente modal com câmera:
  - Visualização da câmera em tela cheia
  - Overlay com área de scan (retângulo central)
  - Animação de linha escaneando
  - Ao detectar código de barras:
    - Vibração curta
    - Busca produto na Open Food Facts API (https://world.openfoodfacts.org/api/v2/product/{barcode})
    - Exibe resultado: nome, marca, macros por 100g, porção
    - Stepper de porção
    - Botão "Registrar"
- Tratamento de erros:
  - Produto não encontrado: "Registrar manualmente"
  - Sem permissão de câmera: solicitar permissão
  - API offline: timeout com fallback

### Passo 184 — Implementar parsing de macros por IA (descrição natural)

**Edge function ou client-side?**
**Detalhes:**
- Opção 1: edge function `parse-meal` que usa Claude para estimar macros
  - Prompt: "Estime calorias, proteínas, carboidratos e gorduras para: '200g peito de frango grelhado + 100g arroz branco + salada de folhas'"
  - Resposta estruturada: JSON com macros
- Opção 2: base de dados local (tabela de alimentos TACO/TBCA) + fuzzy matching
  - Mais rápido, offline, sem custo de API
  - Menos flexível para descrições complexas
- Implementar opção 2 como primária, opção 1 como fallback
- Criar `src/features/nutrition/foodDatabase.ts` com alimentos comuns e seus macros

### Passo 185 — Construir stepper de porção com recálculo automático

**Integrar no MealLogInput**
**Detalhes:**
- Componente `PortionStepper`:
  - Botão "-" e "+" ao redor do valor da porção
  - Porções: 0.5×, 0.75×, 1×, 1.25×, 1.5×, 2×, 3×
  - Ao alterar porção, recalcula automaticamente:
    - Calorias, proteína, carbs, gordura, fibra
  - Animação: números transitam suavemente (MotiView animate presence)
  - Label: "Porção padrão: 100g / Porção atual: 150g"

### Passo 186 — Implementar tracking de macros, micronutrientes e hidratação

**Integrar no nutrition.tsx**
**Detalhes:**
- Card "Metas Diárias":
  - 3 barras de progresso (macros):
    - Proteína: Xg / Yg (cores.violet)
    - Carboidratos: Xg / Yg (cores.cyan)
    - Gorduras: Xg / Yg (cores.magenta)
  - Calorias totais: X / Y kcal (barra maior)
  - Progresso animado (width transition)
- Card "Hidratação":
  - Copos de água (8 copos = 2L)
  - Botão "+" para adicionar copo (250ml)
  - Progresso visual: copos preenchidos com cor cyan
- Card "Micronutrientes" (se dados disponíveis):
  - Fibras, Sódio, Açúcar
  - Barras menores

### Passo 187 — Construir tracker de suplementos e cafeína

**Integrar no nutrition.tsx**
**Detalhes:**
- Card "Suplementos":
  - Lista de suplementos do usuário (definidos em settings ou profile)
  - Cada um com toggle "Tomado hoje"
  - Exemplos: Creatina, Whey Protein, Multivitamínico, Ômega-3, Vitamina D
  - Registro persiste em `nutrition_logs` com meal_type='supplement'
- Card "Cafeína":
  - Contador de cafeína do dia (mg)
  - Botões rápidos: "+ Café (95mg)", "+ Espresso (63mg)", "+ Chá (47mg)"
  - Alerta se > 400mg (limite diário recomendado)
  - Alerta se cafeína após 16h: "Cafeína tardia pode afetar seu sono"

### Passo 188 — Implementar calculadora de BMR (Katch-McArdle)

**Arquivo a criar:** `src/utils/metabolism.ts`
**Detalhes:**
- Função `calculateBMR(weightKg, bodyFatPct)`:
  - Fórmula Katch-McArdle:
    - Lean Body Mass (LBM) = weight × (1 - bodyFatPct / 100)
    - BMR = 370 + (21.6 × LBM)
  - Retorna BMR em kcal/dia
- Função `calculateBMR_MifflinStJeor(weightKg, heightCm, age, sex)`:
  - Fallback se bodyFatPct não disponível
  - Homem: 10 × weight + 6.25 × height - 5 × age + 5
  - Mulher: 10 × weight + 6.25 × height - 5 × age - 161
- Preferir Katch-McArdle quando BF% disponível (mais preciso para atletas)

### Passo 189 — Construir estimador adaptativo de TDEE

**Arquivo a editar:** `src/utils/metabolism.ts`
**Detalhes:**
- Função `estimateTDEE(bmr, activeKcals, activityLevel)`:
  - TDEE = BMR + activeKcals × 0.20 (coeficiente de 20% conforme README)
  - Ajuste por activity level:
    - Sedentário: BMR × 0.2
    - Leve: BMR × 0.375
    - Moderado: BMR × 0.55
    - Intenso: BMR × 0.725
    - Atleta: BMR × 0.9
  - Active kcals vêm do Health Connect (TotalCaloriesBurned - BMR estimado)
  - Média móvel de 7 dias para suavizar variações
- Atualização diária com novos dados do Health Connect

### Passo 190 — Implementar metas nutricionais por objetivo fisiológico

**Arquivo a editar:** `src/utils/metabolism.ts`
**Detalhes:**
- Função `calculateMacroTargets(tdee, objective, weightKg, lbmKg)`:
  - Perda de gordura:
    - Déficit de 15-25% do TDEE
    - Proteína: 2.0-2.4 g/kg de peso corporal
    - Gordura: 20-25% das calorias
    - Carbs: restante
  - Ganho de massa muscular:
    - Superávit de 10-15% do TDEE
    - Proteína: 1.6-2.2 g/kg
    - Gordura: 20-30%
    - Carbs: restante
  - Recomposição corporal:
    - Manutenção calórica (TDEE)
    - Proteína: 2.0-2.4 g/kg
    - Gordura: 20-25%
    - Carbs: restante
  - Manutenção / Performance:
    - Manutenção ou leve superávit
    - Proteína: 1.6-2.0 g/kg
    - Balanceado
- Retorna: `{ calories, proteinG, carbsG, fatG }`

### Passo 191 — Construir distribuição personalizada de macros

**Integrar no nutrition.tsx**
**Detalhes:**
- Exibir metas calculadas com indicadores visuais
- Permitir override manual (usuário pode ajustar metas)
- Mostrar justificativa: "Meta de proteína: 160g (2.0g/kg) para preservar massa magra durante déficit"
- Gráfico de pizza/rosquinha: distribuição calórica dos macros

### Passo 192 — Implementar sugestão dinâmica de ingestão calórica

**Integrar no nutrition.tsx**
**Detalhes:**
- Card "Sugestão de Hoje":
  - Baseado no TDEE + objetivo + gasto do dia (se dados Health Connect disponíveis)
  - Ajuste dinâmico: "Hoje você já gastou 450 kcal em exercícios. Meta ajustada: 2.450 kcal"
  - Status: "Restam 850 kcal para hoje" com barra de progresso

### Passo 193 — Construir recalibração automática de macros

**Arquivo a editar:** `src/utils/metabolism.ts`
**Detalhes:**
- Função `recalibrateMacros(profile, recentData)`:
  - Chamada semanalmente ou quando peso corporal muda > 2%
  - Recalcula TDEE com novos dados de peso e composição corporal
  - Ajusta metas baseado no progresso:
    - Perda de peso muito rápida (>1% peso/semana) → reduz déficit
    - Perda de peso estagnada → aumenta déficit levemente
    - Ganho de massa com muito ganho de gordura → reduz superávit
  - Log da recalibração em `goal_adjustments` ou metadata

### Passo 194 — Implementar alertas inteligentes

**Integrar no nutrition.tsx e via notifications**
**Detalhes:**
- Gatilhos:
  - Déficit agressivo excessivo: ingestão < BMR por 3+ dias → "Sua ingestão está muito baixa. Risco de perda muscular e queda metabólica."
  - Baixa ingestão proteica: proteína < meta por 3+ dias → "Sua ingestão de proteína está abaixo do ideal para seu objetivo."
  - Inconsistência alimentar: alta variância dia-a-dia → "Sua ingestão calórica está muito irregular. Consistência é chave."
  - Queda metabólica prolongada: peso estagnado com baixa ingestão → "Possível adaptação metabólica. Considere um diet break."
- Exibidos como cards de alerta (cor caution) no nutrition.tsx

### Passo 195 — Construir visualizações de correlação nutrição × fisiologia

**Integrar no nutrition.tsx ou body-composition.tsx**
**Detalhes:**
- Gráficos de correlação:
  - Nutrição × HRV: ingestão calórica diária vs HRV do dia seguinte
  - Nutrição × Recuperação: macros vs readiness score
  - Nutrição × Sono: refeição tardia vs qualidade do sono
- Usar dados do Correlation Engine (Phase 17) se disponíveis
- Placeholder com mock até V3 engine implementado

---

## PHASE 19: V3 — Composição Corporal (body-composition.tsx)

### Passo 196 — Construir tela body-composition.tsx

**Arquivo a criar:** `app/(app)/body-composition.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Composição Corporal"
- Seção 1: Card "Registrar Medição" (peso, BF%, medidas)
- Seção 2: Gráfico de evolução do peso (linha)
- Seção 3: Gráfico de percentual de gordura corporal (linha)
- Seção 4: Gráfico de massa magra (linha ou barra empilhada)
- Seção 5: Card de tendências (semanal, mensal)
- Seção 6: Card de correlações fisiológicas
- Seção 7: Dashboard metabólico longitudinal

### Passo 197 — Implementar gráfico de tracking de peso

**Integrar no body-composition.tsx**
**Detalhes:**
- Hook `useWeightHistory()`:
  - Query: body_composition_measurements (weight_kg, measurement_date), últimos 90 dias
- GlowLineChart:
  - Linha do peso com pontos de dados
  - Linha de tendência (média móvel 7 dias) sobreposta em cor diferente
  - Meta de peso como linha horizontal tracejada (se definida)
  - Color: violet para perda, cyan para ganho (baseado no objetivo)
  - Tooltip: data, peso, delta desde início

### Passo 198 — Construir gráfico de percentual de gordura corporal

**Integrar no body-composition.tsx**
**Detalhes:**
- GlowLineChart:
  - Linha de BF%, cor magenta
  - Linha de tendência (média móvel 7 dias)
  - Zonas de referência: "Atlético" (6-13% H, 14-20% M), "Fitness" (14-17% H, 21-24% M), etc.
  - Color coding das zonas no fundo do gráfico
- Se BF% não disponível para todas as medições, mostrar apenas pontos com dados

### Passo 199 — Construir gráfico de evolução de massa magra

**Integrar no body-composition.tsx**
**Detalhes:**
- Gráfico de barras ou linha:
  - Massa magra em kg, cor teal
  - Meta de ganho de massa magra como linha tracejada
- Breakdown: peso total = massa gorda + massa magra (barra empilhada)
- Indicador: % de massa magra no peso total

### Passo 200 — Implementar tendências semanais e mensais

**Integrar no body-composition.tsx**
**Detalhes:**
- Card "Tendências":
  - Cards com MetricDelta:
    - Peso: "∆ -0.5 kg esta semana" / "∆ -2.1 kg este mês"
    - BF%: "∆ -0.3% esta semana"
    - Massa Magra: "∆ +0.2 kg este mês"
  - Ritmo de mudança: "Nesse ritmo, você atingirá sua meta em 8 semanas"
  - Projeção simples: linha tracejada no gráfico

### Passo 201 — Construir correlações de composição corporal

**Integrar no body-composition.tsx**
**Detalhes:**
- Card "Correlações":
  - Peso × Ingestão Calórica: scatter + linha de tendência
  - Gordura Corporal × Recuperação: correlação BF% vs readiness score
  - Sono × Fome/Adesão: qualidade do sono vs consistência alimentar
  - Macros × Performance: ingestão de proteína vs volume de treino
- Usar dados do Correlation Engine quando disponível

### Passo 202 — Implementar calculadora de Lean Body Mass

**Arquivo a editar:** `src/utils/metabolism.ts`
**Detalhes:**
- Função `calculateLeanBodyMass(weightKg, bodyFatPct)`:
  - LBM = weight × (1 - bodyFatPct / 100)
- Função `estimateBodyFatPct(bmi, age, sex)`:
  - Fórmula da Marinha Americana (US Navy):
    - Homem: 86.010 × log10(waist - neck) - 70.041 × log10(height) + 36.76
    - Mulher: 163.205 × log10(waist + hip - neck) - 97.684 × log10(height) - 78.387
  - Requer medidas de circunferência (waist, hip, neck)
  - Usado como fallback quando BF% não disponível via bioimpedância/adipômetro
- Função `calculateFFMI(leanMassKg, heightCm)`:
  - FFMI = leanMassKg / (heightCm/100)²
  - Indicador de muscularidade: <18 (abaixo da média), 18-20 (média), 20-22 (acima da média), 22-24 (excelente), >24 (suspeito - possível uso de PEDs)

### Passo 203 — Construir dashboard metabólico longitudinal

**Integrar no body-composition.tsx**
**Detalhes:**
- Card "Dashboard Metabólico":
  - Visualização consolidada dos últimos 90 dias:
    - Gráfico de 4 painéis (2×2):
      1. Peso
      2. BF%
      3. Massa Magra
      4. Ingestão Calórica
  - Todos alinhados no mesmo eixo X (datas)
  - Anotações de eventos: "Iniciou déficit", "Aumentou proteína", "Férias"
  - Interpretação IA: "Você perdeu 3.2 kg em 8 semanas, mantendo massa magra estável. Excelente recomposição."

---

## PHASE 20: V3 — AI Weekly Narrative

### Passo 204 — Implementar chamada à edge function weekly-narrative

**Arquivo a criar:** `src/features/insights/hooks/useWeeklyNarrative.ts`
**Detalhes:**
- Hook `useWeeklyNarrative(weekIso)`:
  - Query key: `['insight', 'weekly_narrative', weekIso]`
  - Query fn:
    1. Verifica cache em ai_insights (kind='weekly_narrative', for_date = domingo da semana)
    2. Se cacheado: retorna
    3. Se não: chama `supabase.functions.invoke('weekly-narrative', { body: { weekIso } })`
    4. On success: query é preenchida com o resultado
  - StaleTime: Infinity (narrativa semanal não muda)
  - Semana atual: `getISOWeek(new Date())`

### Passo 205 — Construir componente de display da narrativa

**Arquivo a criar:** `src/features/insights/components/WeeklyNarrative.tsx`
**Detalhes:**
- Componente que recebe o conteúdo da narrativa e exibe formatado:
  - 4 seções com ícones e títulos:
    1. 🏋️ Treino
    2. 😴 Sono
    3. 💚 Recuperação
    4. 📊 Síntese da Semana
  - Cada seção: título em variant="h3" + texto em variant="body"
  - Separadores visuais entre seções (linha fina com gradiente)
  - Citação em destaque (se houver) em itálico, cor violet
- Animação de entrada: fade-in stagger (cada parágrafo aparece sequencialmente)

### Passo 206 — Implementar cache por semana ISO

**Integrar no useWeeklyNarrative**
**Detalhes:**
- Query key inclui `weekIso`
- Cache persiste offline (React Query persist)
- Verificação de semana atual: `shouldRegenerate = currentWeek !== cachedWeek`
- Indicador: "Narrativa da Semana 21 (19-25 Mai)" com badge "Gerada"

### Passo 207 — Construir botão de regeneração manual

**Integrar no WeeklyNarrative**
**Detalhes:**
- Botão "Regenerar Narrativa" (ícone refresh):
  - Diálogo de confirmação: "Isso irá gerar uma nova narrativa para esta semana. A anterior será substituída. Continuar?"
  - Ao confirmar: chama `generateWeeklyNarrative.mutate()` (useMutation)
  - Invalida cache da query
  - Mostra loading + "Coach está reescrevendo sua narrativa..."
- Limitação: máx 2 regenerações por semana (evitar abuso de API)

### Passo 208 — Construir card de narrativa com badge Claude + compartilhar

**Integrar no WeeklyNarrative**
**Detalhes:**
- Card GlassCard com:
  - Header: "Narrativa Fisiológica Semanal" + Badge Claude + Badge da semana
  - Corpo: componente WeeklyNarrative
  - Footer: botões
    - "Compartilhar" → share sheet nativa (expo-sharing) com texto formatado
    - "Regenerar" → botão do passo 207
    - "Falar com Coach sobre isso" → abre coach.tsx com contexto da narrativa
- Botão de compartilhar gera texto:
  ```
  🧬 Minha Narrativa Fisiológica — VythaLab
  Semana 21 (19-25 Mai)

  🏋️ Treino: [primeiro parágrafo]
  😴 Sono: [segundo parágrafo]
  💚 Recuperação: [terceiro parágrafo]
  📊 [quarto parágrafo]
  
  via VythaLab — Seu corpo, finalmente compreendido.
  ```

---

## PHASE 21: V3 — Biohacking Lab (biohacking.tsx)

### Passo 209 — Construir tela biohacking.tsx

**Arquivo a criar:** `app/(app)/biohacking.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Biohacking Lab" + badge "n=1"
- Seção 1: Card "Meus Protocolos" (lista de protocolos ativos)
- Seção 2: Card "Registrar Sessão" (form rápido)
- Seção 3: Card "Experimentos Ativos"
- Seção 4: Card "Resultados" (eficácia medida)
- Seção 5: Card "Relatórios Longitudinais"
- FAB: "+" para adicionar protocolo ou entrada

### Passo 210 — Implementar tracking de protocolos

**Arquivo a criar:** `src/features/biohacking/hooks/useProtocols.ts`
**Detalhes:**
- Hook `useProtocols()`:
  - Query: biohack_protocols do usuário
  - CRUD: criar, editar, arquivar protocolos
- Tipos de protocolo predefinidos:
  - Sauna: temperatura, duração, frequência
  - Banho Frio / Cold Plunge: temperatura da água, duração
  - Jejum Intermitente: janela de alimentação (16:8, 18:6, OMAD)
  - Respiração: método (Wim Hof, box breathing, 4-7-8), duração
  - Meditação: tipo, duração
  - Red Light Therapy: comprimento de onda, duração, área
  - Outro: customizado pelo usuário

### Passo 211 — Construir sistema de experimentos n=1

**Arquivo a criar:** `src/features/biohacking/experimentEngine.ts`
**Detalhes:**
- Estrutura de experimento:
  - Baseline: 1-2 semanas sem intervenção
  - Intervenção: 2-4 semanas com protocolo
  - Washout: 1 semana sem (opcional)
  - Métricas monitoradas: HRV, FCR, sono, prontidão, bem-estar
- Função `createExperiment(protocolId, durationDays, metrics[])`:
  - Registra baseline period
  - Agenda checkpoints (diários/semanais)
- Função `evaluateExperiment(experimentId)`:
  - Compara métricas baseline vs intervenção
  - Calcula efeito: delta médio, significância (teste t pareado)
  - Classifica: "Eficaz" (melhora significativa), "Neutro" (sem mudança), "Negativo" (piora)

### Passo 212 — Implementar medição de eficácia por biometria real

**Arquivo a editar:** `src/features/biohacking/experimentEngine.ts`
**Detalhes:**
- Para cada protocolo, ao longo do tempo:
  - Agrega métricas fisiológicas nos dias COM protocolo vs dias SEM
  - Calcula:
    - HRV médio com/sem
    - FCR médio com/sem
    - Readiness score médio com/sem
    - Qualidade do sono com/sem
  - Delta e percentual de mudança
  - Visualização: gráfico de barras comparativo
- Exemplo: "Sauna (4x/semana): +6% HRV, -3% FCR, +8% Readiness"

### Passo 213 — Construir relatórios longitudinais por protocolo

**Integrar no biohacking.tsx**
**Detalhes:**
- Para cada protocolo, card de relatório:
  - Período total de tracking
  - Número de sessões
  - Frequência média
  - Eficácia medida (com/sem comparação)
  - Gráfico de tendência: HRV ao longo do tempo com marcadores de sessão
  - Correlação dose-resposta: mais sauna = mais HRV? (se dados suficientes)
- Relatório mais detalhado em BottomSheet ao tocar no card

### Passo 214 — Implementar logging de entrada de protocolo

**Integrar no biohacking.tsx**
**Detalhes:**
- Componente `ProtocolEntryForm` (modal ou BottomSheet):
  - Data (default: hoje)
  - Duração (minutos)
  - Intensidade (1-5, específico por tipo):
    - Sauna: temperatura
    - Cold Plunge: temperatura da água
    - Jejum: horas em jejum
  - Efeito percebido (1-5, Likert):
    - 😫 (Muito ruim) a 😊 (Muito bom)
  - Notas (texto opcional)
- Botão "Registrar" → INSERT em biohack_entries
- Feedback: "Sessão registrada! ✓"
- Quick-log: botões rápidos para protocolos frequentes (ex: "Sauna 20min" já pré-preenchido)

---

## PHASE 22: V3 — Performance Heatmaps

### Passo 215 — Construir grids de heatmap (recuperação, treino, sono)

**Arquivo a criar:** `src/features/recovery/components/PerformanceHeatmap.tsx`
**Detalhes:**
- Componente `PerformanceHeatmap`:
  - Props: `type` ('recovery' | 'training' | 'sleep'), `data`, `days` (7 | 30 | 90)
  - Grid de calor:
    - Eixo X: datas (colunas)
    - Eixo Y: períodos do dia (manhã, tarde, noite) ou métricas específicas
    - Ou formato alternativo: dias da semana (linhas) × semanas (colunas) — estilo GitHub contribution graph
  - Cada célula: cor mapeada do valor (gradiente strain → ready)
  - Tamanho da célula: calculado para caber na tela
  - Labels: datas abreviadas nos eixos

### Passo 216 — Implementar agregação por hora/dia

**Arquivo a criar:** `src/features/recovery/heatmapData.ts`
**Detalhes:**
- Função `aggregateForHeatmap(type, days)`:
  - Recovery: readiness_score ou HRV por dia
  - Training: volume total ou strain por dia
  - Sleep: duração ou sleep_score por dia
  - Agrega dados do Supabase para o período
  - Retorna matriz [dias][métricas] com valores normalizados 0-1
- Normalização: min-max scaling dentro do período visível
- Paleta de cores: array de cores interpoladas entre strain (#FF6B8A) → caution (#FFB84F) → ready (#34D8B4)

### Passo 217 — Construir display de janelas fisiológicas ideais

**Integrar no recovery.tsx ou home.tsx**
**Detalhes:**
- Analisando heatmaps históricos:
  - Identificar padrões: "Sua melhor performance é às terças-feiras à tarde"
  - "Seu pior dia de recuperação é segunda-feira"
  - "Sua melhor janela de sono é 23h-7h"
- Card "Janelas Fisiológicas":
  - Lista de descobertas com ícones
  - Baseado em análise dos heatmaps (médias por dia da semana, hora do dia)

### Passo 218 — Implementar drill-down animado por célula

**Integrar no PerformanceHeatmap**
**Detalhes:**
- Ao tocar em uma célula:
  - Animação de escala (1 → 1.3 → 1.0, spring)
  - Célula ganha borda branca
  - BottomSheet sobe com detalhes daquele dia/período
- Conteúdo do BottomSheet (reutilizar lógica do passo 89):
  - Data
  - Score / valor da célula
  - Barra de progresso animada
  - Interpretação contextual
  - Métricas auxiliares

### Passo 219 — Construir escala de cores do heatmap

**Arquivo a editar:** `src/features/recovery/heatmapData.ts`
**Detalhes:**
- Função `getHeatmapColor(value, type)`:
  - Mapeia valor normalizado (0-1) para cor
  - Recovery: 0 = strain (ruim), 1 = ready (bom)
  - Training: 0 = sem treino, 1 = treino intenso (invertido? ou não)
  - Sleep: 0 = pouco sono, 1 = sono ideal
  - Interpolação: usar chroma.js ou função própria de lerp em RGB
- Cores exportadas: paleta de 10 stops entre strain → caution → ready

### Passo 220 — Implementar utilitários de computação de dados do heatmap

**Refatorar src/features/recovery/heatmapData.ts**
**Detalhes:**
- Adicionar funções auxiliares:
  - `getWeekdayAverage(data)` — média por dia da semana
  - `getRollingAverage(data, window)` — média móvel
  - `findBestDay(data)` — dia com melhor média
  - `findWorstDay(data)` — dia com pior média
- Testes unitários para todas as funções

---

## PHASE 23: Future Vision — BLE Direct Sensor (ble-pair.tsx)

### Passo 221 — Instalar e configurar react-native-ble-plx (lazy-loaded)

**Arquivo a editar:** `package.json`, `app.json`
**Detalhes:**
- Instalar: `npx expo install react-native-ble-plx`
- Configurar plugin no `app.json`:
  ```json
  "plugins": [
    [
      "react-native-ble-plx",
      {
        "isBackgroundEnabled": true,
        "modes": ["peripheral", "central"],
        "bluetoothAlwaysPermission": "Allow VythaLab to connect to heart rate sensors"
      }
    ]
  ]
  ```
- Adicionar permissões Android no `app.json`:
  - `android.permissions: ["BLUETOOTH", "BLUETOOTH_ADMIN", "BLUETOOTH_CONNECT", "BLUETOOTH_SCAN", "ACCESS_FINE_LOCATION"]`
- Implementar lazy loading:
  - `const BleManager = lazy(() => import('react-native-ble-plx').then(m => ({ default: m.BleManager })))`
  - Só inicializar quando usuário navega para ble-pair.tsx
  - Evita crash em dispositivos sem BLE ou durante boot

### Passo 222 — Construir BLE Manager com tratamento de permissões

**Arquivo a criar:** `src/features/ble/BleManager.ts`
**Detalhes:**
- Classe `HeartRateBleManager`:
  - Singleton pattern
  - `initialize()`: verifica estado do Bluetooth, solicita permissões
  - `startScan(onDeviceFound)`: escaneia dispositivos com HR service (0x180D)
  - `connect(deviceId)`: conecta ao dispositivo, descobre serviços
  - `disconnect()`: desconecta e limpa recursos
  - `monitorHeartRate(onHeartRate)`: subscreve à característica 0x2A37
  - `destroy()`: limpa tudo (chamado ao sair da tela)
- Estados: idle, scanning, connecting, connected, streaming, error
- Persistência do deviceId no AsyncStorage

### Passo 223 — Implementar parser da característica HR Measurement (0x2A37)

**Arquivo a criar:** `src/features/ble/hrParser.ts`
**Detalhes:**
- Função `parseHeartRateMeasurement(data: Buffer | ArrayBuffer)`:
  - Conforme spec Bluetooth SIG para Heart Rate Measurement (0x2A37):
    - Byte 0: Flags
      - Bit 0: Heart Rate Value Format (0 = uint8, 1 = uint16)
      - Bit 1: Sensor Contact Status
      - Bit 2: Sensor Contact Support
      - Bit 3: Energy Expended Status
      - Bit 4: RR-Interval present
    - Byte 1-2 (ou 1): Heart Rate Value (uint8 ou uint16 little-endian)
    - Se RR-Interval present: 2 bytes por intervalo, em unidades de 1/1024 segundos
  - Retorna: `{ heartRate: number, rrIntervals?: number[], contactDetected?: boolean }`
- Função `rrToHrv(rrIntervals)`:
  - Calcula RMSSD dos RR intervals: sqrt(mean(squared_differences))
  - Retorna HRV em ms

### Passo 224 — Construir UI de scanner BLE (ble-pair.tsx)

**Arquivo a criar:** `app/ble-pair.tsx`
**Detalhes:**
- Tela modal:
  - Header: "Parear Sensor Cardíaco" + botão fechar
  - Status atual: "Procurando dispositivos..." ou "Nenhum encontrado"
  - Lista de dispositivos encontrados (FlatList):
    - Cada item: nome, RSSI (força do sinal), ID
    - Ícone: chest strap, smartwatch, ou genérico baseado no nome
    - Indicador de intensidade do sinal (barrinhas)
    - Touch → conecta ao dispositivo
  - Botão "Escanear novamente"
  - Dispositivos já pareados: seção "Conectado anteriormente" com último dispositivo
- Loading durante conexão: spinner + "Conectando ao Polar H10..."
- Sucesso: "Conectado! ✓" + navega de volta
- Erro: mensagem específica ("Dispositivo não encontrado", "Permissão negada", etc.)

### Passo 225 — Implementar compatibilidade com principais sensores

**Arquivo a editar:** `src/features/ble/BleManager.ts`
**Detalhes:**
- Lista de dispositivos conhecidos e suas particularidades:
  - Polar H10: suporta HR + RR intervals, nome típico "Polar H10 XXXXXX"
  - Garmin HRM: suporta HR + RR, nome "HRM-XXX"
  - Wahoo Tickr: suporta HR + RR
  - Smartwatches (Samsung, Garmin, etc.): podem expor HR via BLE
- Filtro no scan: apenas dispositivos com serviço 0x180D
- Timeout de scan: 30 segundos (depois para e mostra "Nenhum encontrado")

### Passo 226 — Construir componente LiveHrPill

**Arquivo a criar:** `src/features/ble/components/LiveHrPill.tsx`
**Detalhes:**
- Componente compacto para mostrar FC ao vivo durante treinos/corridas:
  - Posicionado no topo da tela (workout-active, run-active)
  - 4 estados visuais:
    1. **idle**: "FC" texto textMuted, ícone coração vazio — não conectado
    2. **connecting**: "FC" + spinner pequeno, texto "Conectando..." — conectando ao sensor
    3. **streaming**: valor da FC (ex: "142") pulsando (scale animado 1→1.05→1 no ritmo cardíaco), ícone coração cheio batendo (Moti scale sequencial), cor ready/cyan
    4. **error**: "FC" + ícone ⚠️, texto "Erro", cor strain — desconectado/erro
  - Formato: pill (borderRadius full), fundo surface com glass
  - Padding: micro horizontal, tight vertical
  - Toque no pill → navega para ble-pair.tsx (se desconectado) ou mostra info do sensor

### Passo 227 — Integrar LiveHrPill no workout-active.tsx e run-active.tsx

**Integrar nas telas de treino e corrida**
**Detalhes:**
- No `workout-active.tsx`:
  - LiveHrPill posicionado no header, ao lado do cronômetro
  - Se sensor conectado: mostra FC atual
  - FC é registrada junto com os sets? Opcional — armazenar FC média do exercício nos metadados
- No `run-active.tsx`:
  - LiveHrPill posicionado no topo
  - FC em tempo real junto com as outras métricas (distância, pace)
  - FC é salva com os route points (interpolada)

### Passo 228 — Implementar auto-reconnect (3 tentativas em 10s)

**Arquivo a editar:** `src/features/ble/BleManager.ts`
**Detalhes:**
- Função `autoReconnect(deviceId)`:
  - Ao detectar desconexão inesperada:
    1. Tentativa 1: reconectar imediatamente
    2. Tentativa 2: esperar 3s, reconectar
    3. Tentativa 3: esperar 7s, reconectar
  - Entre tentativas: verificar se Bluetooth ainda está ligado
  - Se todas falharem: estado = error, notificar usuário
  - Se reconectar com sucesso: restaurar subscriptions
- Máximo de 10s total de tentativas
- Indicador: pill mostra "Reconectando..." durante tentativas

### Passo 229 — Construir persistência do dispositivo pareado

**Arquivo a editar:** `src/stores/ble.store.ts`
**Detalhes:**
- Zustand store com persist (AsyncStorage):
  ```typescript
  interface BleStore {
    lastConnectedDevice: { id: string; name: string } | null;
    isConnected: boolean;
    heartRate: number | null;
    connectionState: 'idle' | 'connecting' | 'connected' | 'streaming' | 'error';
    setDevice: (device) => void;
    setHeartRate: (hr) => void;
    setConnectionState: (state) => void;
    clearDevice: () => void;
  }
  ```
- Ao conectar com sucesso: salva device no store (persiste no AsyncStorage)
- Ao abrir app: verifica se há dispositivo salvo e tenta reconectar automaticamente (se usuário estava usando)

### Passo 230 — Implementar lazy-load resilience

**Arquivo a editar:** `src/features/ble/BleManager.ts`
**Detalhes:**
- BLE manager só é inicializado quando:
  1. Usuário navega para ble-pair.tsx, OU
  2. Usuário inicia treino/corrida com sensor previamente pareado
- Se BLE não disponível (emulador, dispositivo sem BLE, permissão negada):
  - Erro é capturado silenciosamente
  - LiveHrPill mostra estado "idle" (não erro)
  - Botão "Parear Sensor" no profile mostra "BLE não disponível neste dispositivo"
- Cleanup: ao sair de telas que usam BLE, desconectar e liberar recursos (evitar vazamento)

---

## PHASE 24: Future Vision — Goal System + Gamification (goals.tsx)

### Passo 231 — Construir tela goals.tsx

**Arquivo a criar:** `app/(app)/goals.tsx`
**Detalhes:**
- Layout: ScrollView com AuroraBackground
- Header: "Metas" + badge com total de metas ativas
- Seção 1: Card "Resumo Semanal" (X/Y metas atingidas)
- Seção 2: Lista de metas por domínio (agrupadas ou em tabs)
- Seção 3: Card "Streaks" (sequências ativas)
- FAB: "+" para adicionar nova meta

### Passo 232 — Implementar tipos de meta por domínio

**Arquivo a criar:** `src/features/goals/types.ts`
**Detalhes:**
- Definição de metas por domínio:
  - Training: "3 treinos por semana", "Volume semanal > 10.000 kg"
  - Running: "20 km por semana", "3 corridas por semana"
  - Recovery: "Readiness médio > 70", "Sono > 7h por noite"
  - Nutrition: "Proteína > 150g/dia", "Calorias dentro da meta ±10%"
  - Biohacking: "Sauna 3x/semana", "Meditação 5x/semana"
- Target types: count, duration, distance, frequency, score
- Periods: daily, weekly, monthly

### Passo 233 — Construir engine de recalibração automática

**Arquivo a criar:** `src/features/goals/goalEngine.ts`
**Detalhes:**
- Função `recalibrateGoals(userId)`:
  - Verifica sinais fisiológicos e ajusta metas:
    - Overtraining detectado: reduz metas em 40%, cooldown 7 dias
    - Peak readiness (readiness > 85): aumenta metas em 20%, cooldown 3 dias
    - Low readiness (< 40): reduz metas em 20%, cooldown 3 dias
    - Sleep deficit (< 6h média 3d): reduz metas em 10%, cooldown 3 dias
  - Registra ajuste em `goal_adjustments` com motivo
  - Notifica usuário: "Suas metas foram ajustadas devido à fadiga detectada"

### Passo 234 — Implementar engine de detecção de sinais com cooldowns

**Arquivo a editar:** `src/features/goals/goalEngine.ts`
**Detalhes:**
- Sistema de cooldown para evitar recalibrações frequentes:
  - Overtraining: cooldown 7 dias
  - Peak readiness: cooldown 3 dias
  - Low readiness: cooldown 3 dias
  - Sleep deficit: cooldown 3 dias
- Verifica `goal_adjustments` para última recalibração por signal_type
- Se dentro do cooldown: não recalibra novamente

### Passo 235 — Construir seeding automático de metas por objetivo

**Arquivo a editar:** `src/features/goals/goalEngine.ts`
**Detalhes:**
- Função `seedGoalsForObjective(userId, objective)`:
  - Baseado no objetivo primário do perfil, cria metas iniciais:
    - Fat loss: déficit calórico consistente, 4+ treinos/semana, 7h+ sono, steps diários
    - Muscle gain: superávit proteico, 3-5 treinos/semana, volume progressivo, sono 7.5h+
    - Recomp: proteína alta, treinos consistentes, manutenção calórica
    - Performance: periodização, recovery score > 60, volume específico
    - Maintenance: consistência geral, prevenção de lesões
  - Insere metas em `goals` com valores padrão adequados
  - Chamado ao completar onboarding

### Passo 236 — Construir BottomSheet "Adicionar Meta"

**Integrar no goals.tsx**
**Detalhes:**
- Componente `AddGoalSheet` (BottomSheet):
  - Campo 1: Domínio (SegmentedControl: Treino, Corrida, Recuperação, Nutrição, Biohacking)
  - Campo 2: Tipo de meta (picker condicional ao domínio)
  - Campo 3: Valor alvo (stepper ou TextInput numérico)
  - Campo 4: Período (daily / weekly / monthly)
  - Campo 5: Título (TextInput) — auto-gerado baseado nos campos acima, mas editável
  - Botão "Criar Meta" → INSERT em goals

### Passo 237 — Implementar sistema de streaks

**Arquivo a criar:** `src/features/goals/streakEngine.ts`
**Detalhes:**
- Função `updateStreaks(userId)`:
  - Para cada meta ativa:
    - Verifica `goal_completions` para calcular streak atual
    - Streak = número de períodos consecutivos (indo para trás) completados
    - Atualiza `current_streak` e `best_streak` se necessário
  - Milestone labels:
    - 🔥 3: "Iniciante"
    - 🔥 7: "Em Ritmo"
    - 🔥 10: "Consistente"
    - 🔥 30: "Elite"
    - 🔥 60: "Lenda"
    - 🔥 100: "Imparável"
- Sincronização client-side: calculado localmente baseado em `goal_completions`
- Sem round-trip explícito — evita chamada extra ao servidor

### Passo 238 — Construir card de resumo semanal

**Integrar no goals.tsx (topo)**
**Detalhes:**
- Card "Resumo da Semana":
  - Barra de progresso: X/Y metas atingidas
  - Se todas completas: 🏆 troféu animado + confetti (Moti)
  - Lista compacta de metas com check (✓ verde) ou cross (✗ strain)
  - Texto: "3 de 5 metas concluídas esta semana"
  - Período: "Semana 21 (19-25 Mai)"

### Passo 239 — Implementar deduplicação de goal_completions

**Arquivo a editar:** `src/features/goals/goalEngine.ts`
**Detalhes:**
- Ao marcar meta como completa:
  - Calcula `period_key`: ex '2026-W21' para semanal, '2026-05-24' para diário
  - Upsert em `goal_completions` com ON CONFLICT (goal_id, period_key) DO NOTHING
  - Isso evita duplicação mesmo se usuário marcar várias vezes
- Ao verificar streak: query `goal_completions` por goal_id, ordenado por period_key DESC

### Passo 240 — Construir sincronização de streak client-side

**Arquivo a editar:** `src/features/goals/streakEngine.ts`
**Detalhes:**
- Streak é calculado inteiramente no cliente:
  - Fetch todas as `goal_completions` do usuário (ordenadas por period_key DESC)
  - Calcula streak percorrendo períodos consecutivos
  - Não requer campo `current_streak` no banco (embora tenha para caching)
- Atualização: quando nova completion é registrada, recalcula streak localmente
- Opcional: background sync para atualizar `current_streak` no banco (para notificações)

---

## PHASE 25: Future Vision — Biological Age / Recovery Age (recovery-age.tsx)

### Passo 241 — Construir tela recovery-age.tsx

**Arquivo a criar:** `app/recovery-age.tsx`
**Detalhes:**
- Tela modal com AuroraBackground
- Header: "Idade Fisiológica" + botão fechar
- Seção 1: Card principal "Sua Idade Biológica" (destaque)
- Seção 2: Breakdown por biomarcador
- Seção 3: Longevity Score + Resilience Score
- Seção 4: Recovery Age
- Seção 5: Nível (Elite / Gold / Silver / Bronze)
- Seção 6: Gráficos de tendência (evolução da idade biológica)

### Passo 242 — Implementar estimativa de idade biológica

**Arquivo a criar:** `src/utils/bioage.ts`
**Detalhes:**
- Função `estimateBiologicalAge(hrv, rhr, sleepScore, readinessScore, chronologicalAge)`:
  - Pesos: HRV 40%, FCR 25%, Sono 20%, Prontidão 15%
  - Para cada biomarcador:
    - Comparar com valores de referência populacionais por idade e sexo (Nunan 2010, Ohayon 2004)
    - Calcular "idade equivalente" do biomarcador
    - Ex: HRV de 62ms aos 35 anos → equivalente a pessoa de 28 anos (-7 anos)
  - Idade biológica = Σ(idade_equivalente × peso) / Σ(pesos)
  - Delta: idade_biológica - idade_cronológica
- Retorna: `{ biologicalAge, chronologicalAge, delta, biomarkerAges }`

### Passo 243 — Construir curvas de referência populacionais

**Arquivo a editar:** `src/utils/bioage.ts`
**Detalhes:**
- Dados de referência:
  - Nunan 2010: HRV (RMSSD) por idade e sexo
    - Percentis: 5, 10, 25, 50, 75, 90, 95
  - Ohayon 2004: Sono por idade
    - Duração típica por faixa etária
- Função `getPopulationReference(metric, age, sex)`:
  - Interpola entre faixas etárias
  - Retorna: `{ p50, p25, p75, p10, p90 }`
- Função `getPercentile(value, metric, age, sex)`:
  - Calcula em qual percentil o valor do usuário está

### Passo 244 — Implementar Longevity Score e Resilience Score

**Arquivo a editar:** `src/utils/bioage.ts`
**Detalhes:**
- `calculateLongevityScore(biologicalAge, chronologicalAge, hrv, rhr, sleep)`:
  - Base: idade biológica vs cronológica (quanto mais jovem biologicamente, melhor)
  - Modificadores: HRV alto (+), FCR baixo (+), sono consistente (+)
  - Score 0-100
- `calculateResilienceScore(hrvRecoveryRate, readinessVariability, stressResponse)`:
  - HRV Recovery Rate: quão rápido HRV normaliza após treino intenso
  - Readiness Variability: variância do readiness (menos variância = mais resiliente)
  - Stress Response: magnitude da resposta a estressores
  - Score 0-100

### Passo 245 — Construir display de Recovery Age

**Integrar no recovery-age.tsx**
**Detalhes:**
- Card "Recovery Age":
  - Anel similar ao RingScore, mas com cor diferente (teal)
  - Número central: idade de recuperação (ex: "32 anos")
  - Delta: "+3 anos" acima da idade cronológica (cor strain) ou "-5 anos" abaixo (cor ready)
  - Explicação: "Seu corpo se recupera como o de uma pessoa de 32 anos"
  - Baseado em: velocidade de normalização de HRV, FCR e readiness após esforço

### Passo 246 — Construir sistema de níveis (Elite / Gold / Silver / Bronze)

**Integrar no recovery-age.tsx**
**Detalhes:**
- Classificação baseada no delta (idade biológica - idade cronológica):
  - 🥉 Bronze: delta > +5 anos (biológica maior que cronológica)
  - 🥈 Silver: delta entre 0 e +5 anos
  - 🥇 Gold: delta entre -5 e 0 anos
  - 💎 Elite: delta < -5 anos (biológica menor que cronológica)
- Card com medalha/nível + badge animado
- Requisitos para subir de nível (ex: "Faltam -2 anos para atingir Gold")
- Celebração ao subir de nível (animação Moti + confetti)

### Passo 247 — Implementar breakdown por biomarcador com deltas

**Integrar no recovery-age.tsx**
**Detalhes:**
- Card "Breakdown":
  - Para cada biomarcador:
    - Ícone + nome
    - Idade equivalente (ex: "VFC: equivale a 28 anos")
    - Delta: "-7 anos vs sua idade" (cor ready) ou "+3 anos" (cor strain)
    - Barra de contribuição: peso do biomarcador no cálculo
    - Percentil populacional: "Seu VFC está no percentil 78"
  - Gráfico radar/spider: 4 eixos (VFC, FCR, Sono, Prontidão) com sobreposição do usuário vs referência

### Passo 248 — Construir gamificação de evolução fisiológica

**Integrar no recovery-age.tsx**
**Detalhes:**
- Gráfico de tendência:
  - Linha: idade biológica estimada ao longo dos últimos 90 dias (ou desde o início)
  - Linha de referência: idade cronológica (horizontal)
  - Objetivo: linha biológica abaixo da cronológica
- Conquistas e badges:
  - "Rejuvenescimento": reduziu idade biológica em 1+ ano
  - "Consistente": 30+ dias de tracking contínuo
  - "Elite Physiology": atingiu nível Elite
- Compartilhar: "Minha idade biológica é 28 anos — 7 anos abaixo da minha idade real! 🧬"

---

## PHASE 26: Future Vision — Digital Twin (digital-twin.tsx)

### Passo 249 — Construir modal digital-twin.tsx

**Arquivo a criar:** `app/digital-twin.tsx`
**Detalhes:**
- Tela modal com AuroraBackground
- Header: "Gêmeo Digital" + badge "Simulador" + botão fechar
- Corpo dividido em:
  - Painel de parâmetros (metade superior)
  - Gráfico de projeção (metade inferior)
- Layout: ScrollView para acomodar todos os controles + gráfico

### Passo 250 — Implementar engine fitness-fatigue

**Arquivo a criar:** `src/features/digital-twin/fitnessFatigueEngine.ts`
**Detalhes:**
- Modelo Fitness-Fatigue:
  - Fitness (F): acumula com treinos, decai lentamente (decaimento ~3%/dia)
  - Fatigue (f): acumula com treinos, decai rapidamente (decaimento ~20%/dia)
  - Performance = F - f
  - Readiness ∝ Performance, normalizado para 0-100
- Parâmetros do modelo:
  - Strain por intensidade: leve=20, moderado=40, intenso=65
  - Decaimento de fadiga: 20% por dia (default)
  - Curva de sono: readiness multiplier baseado em horas de sono
    - < 5h: ×0.6
    - 5-6h: ×0.75
    - 6-7h: ×0.9
    - 7-8h: ×1.0 (pico)
    - 8-9h: ×0.95
    - > 9h: ×0.85
  - Protocolo de recuperação (sauna, cold plunge, etc.): bônus +5-15% readiness
- Função `simulateWeek(params)`: retorna projeção de readiness para 7 dias

### Passo 251 — Construir stepper de horas de sono

**Integrar no digital-twin.tsx**
**Detalhes:**
- Componente `SleepStepper`:
  - Label: "Horas de Sono por Noite"
  - Stepper com botões -/+ e valor central
  - Range: 4.0h a 10.0h, passo 0.5h
  - Default: carregado do perfil (média da última semana)
  - Indicador visual: barra horizontal com gradiente (strain → ready → strain nos extremos)
  - Label dinâmico: "7.5h (ideal para recuperação)"

### Passo 252 — Construir seletor de treinos/semana

**Integrar no digital-twin.tsx**
**Detalhes:**
- Componente `WorkoutsPerWeekSelector`:
  - Stepper: 0 a 7 treinos por semana
  - Default: carregado da média do usuário
  - Ícones de haltere para cada dia (linha de 7 ícones, preenchidos conforme seleção)
  - Distribuição sugerida: alternar dias de treino e descanso

### Passo 253 — Construir segmented control de intensidade

**Integrar no digital-twin.tsx**
**Detalhes:**
- Componente `IntensitySelector` (SegmentedControl):
  - Opções: Leve / Moderado / Intenso
  - Default: Moderado
  - Descrição abaixo:
    - Leve: "Recuperação ativa, técnica, baixo volume"
    - Moderado: "Treino normal, volume médio, RPE 6-8"
    - Intenso: "Alta intensidade, alto volume, RPE 8-10, compostos pesados"
  - Cada opção altera o strain input do modelo

### Passo 254 — Construir toggle de protocolo de recuperação

**Integrar no digital-twin.tsx**
**Detalhes:**
- Componente `RecoveryProtocolToggle`:
  - Toggle Switch: "Protocolo de Recuperação Ativo"
  - Se ativo, mostra opções (checkboxes):
    - 🧖 Sauna (3x/semana)
    - 🧊 Cold Plunge (3x/semana)
    - 🧘 Meditação (diário)
    - 🌬️ Breathwork (diário)
  - Cada protocolo ativo adiciona bônus ao readiness

### Passo 255 — Implementar projeção de prontidão em 7 dias

**Integrar no digital-twin.tsx**
**Detalhes:**
- Gráfico `GlowLineChart`:
  - Últimos 3 dias: dados reais (linha sólida, cor cyan)
  - Próximos 7 dias: projeção (linha tracejada, cor violet)
  - Área: banda de intervalo de confiança (opacidade 0.08)
  - Eixo Y: 0-100 (readiness score)
  - Eixo X: dias (3 passados + 7 futuros)
- Gráfico reage em tempo real (animado) a cada mudança de parâmetro:
  - Debounce 300ms (evita recalcular a cada frame)
  - Animação: nova linha faz morph da anterior (Moti transition)
- Marcadores:
  - Dias de treino: pequenos ícones de haltere abaixo do eixo X
  - Picos de prontidão: círculos ready
  - Riscos: círculos strain com tooltip

### Passo 256 — Construir display de riscos e oportunidades contextuais

**Integrar no digital-twin.tsx**
**Detalhes:**
- Card "Análise da Simulação":
  - Riscos detectados (se houver):
    - "⚠️ Risco de overtraining no dia 5 — readiness cai para 38"
    - "⚠️ Déficit de recuperação acumulado — sugira 1 dia extra de descanso"
  - Oportunidades (se houver):
    - "💪 Pico de prontidão no dia 3 — dia ideal para treino intenso"
    - "✨ Readiness chega a 88 na quarta-feira"
  - Recomendações:
    - "Sugestão: reduzir para 4 treinos/semana e adicionar 30min a mais de sono"
  - Texto em pt-BR, linguagem natural

### Passo 257 — Implementar runner da simulação

**Arquivo a editar:** `src/features/digital-twin/fitnessFatigueEngine.ts`
**Detalhes:**
- Função principal `runSimulation(params)`:
  - Inicializa com readiness atual (dia 0)
  - Para cada dia (1 a 7):
    1. Aplica recuperação do sono (sleep multiplier)
    2. Recuperação passiva (decaimento de fadiga 20%)
    3. Se dia de treino: aplica strain (baseado na intensidade)
    4. Se protocolo ativo: aplica bônus de recuperação
    5. Calcula novo readiness = f(fitness, fatigue)
  - Retorna array de 7 valores de readiness projetados
- Otimização: cálculo rápido (< 50ms), adequado para reatividade em tempo real

---

## PHASE 27: Future Vision — Proactive Insights & Notifications

### Passo 258 — Implementar registro de token de push notification

**Arquivo a criar:** `src/features/notifications/pushTokenService.ts`
**Detalhes:**
- Instalar: `npx expo install expo-notifications expo-device`
- Função `registerPushToken(userId)`:
  1. Verifica permissões de notificação (`expo-notifications`)
  2. Se não concedido: solicita permissão (explicando benefício)
  3. Obtém token Expo Push: `Notifications.getExpoPushTokenAsync({ projectId })`
  4. Upsert em `device_tokens`: user_id, token, platform='android', is_active=true
  5. Atualiza token se mudou
- Chamado após login e quando token expira/atualiza
- Listener para mudanças de permissão

### Passo 259 — Implementar 6 gatilhos fisiológicos com cooldowns

**Arquivo a criar/editar:** `supabase/functions/proactive-insights-cron/index.ts` (já iniciado no passo 64)
**Detalhes:**
- Refinar os 6 triggers:
  1. **HRV drop severo**: HRV abaixo de 2 desvios-padrão do baseline 30d → cooldown 6h
  2. **Risco de overtraining**: fatigue score > 80 + overreaching detectado → cooldown 6h
  3. **Fadiga acumulada**: strain acumulado 7d > threshold + readiness em queda → cooldown 12h
  4. **Pico de prontidão**: readiness > 85 + previsão de queda no dia seguinte → cooldown 24h
  5. **Déficit de sono**: sono acumulado 3d < 21h → cooldown 24h
  6. **Deload recomendado**: 6+ semanas sem deload + sinais de overreaching → cooldown 48h
- Para cada trigger disparado:
  - Verificar `notifications_log` com `sent_at > NOW() - cooldown`
  - Se não enviado recentemente: enviar push
  - Registrar em `notifications_log`

### Passo 260 — Implementar notifications_log para histórico + deduplicação

**Integrar na edge function proactive-insights-cron**
**Detalhes:**
- Antes de enviar push:
  ```sql
  SELECT id FROM notifications_log
  WHERE user_id = X
    AND trigger_type = Y
    AND sent_at > NOW() - INTERVAL 'Z hours'
  LIMIT 1
  ```
- Se resultado existe → skip (dentro do cooldown)
- Se não → enviar push + INSERT em notifications_log
- Isso evita spam de notificações

### Passo 261 — Construir deep-link navigation da notificação

**Integrar no app _layout e em cada trigger**
**Detalhes:**
- Cada notificação push inclui `data: { deepLink: '...' }`:
  - HRV drop: `vythalab://recovery?focus=hrv`
  - Overtraining: `vythalab://recovery?focus=overtraining`
  - Fadiga: `vythalab://recovery?focus=fatigue`
  - Pico prontidão: `vythalab://home`
  - Déficit sono: `vythalab://recovery?focus=sleep`
  - Deload: `vythalab://digital-twin`
- Configurar linking no Expo Router:
  - `app/_layout.tsx` com handler de deep link
  - Parsear URL e navegar para a tela correta com parâmetros
- Android: configurar intent filters no AndroidManifest

### Passo 262 — Implementar os 6 tipos de trigger detalhadamente

**Refinar edge function**
**Detalhes:**
- Para cada trigger, lógica específica:
  1. HRV drop: `currentHrv < (baseline30d - 2 * stdDev30d)`
  2. Overtraining: `fatigueScore > 80 AND overreachingDetected`
  3. Fadiga: `accumulatedStrain7d > user90thPercentile AND readinessTrend7d < 0`
  4. Pico: `readinessToday > 85 AND readinessPredictedTomorrow < readinessToday - 10`
  5. Sono: `sleepTotal3d < 21 * 60` (minutos)
  6. Deload: `daysSinceLastDeload > 42 AND (fatigueScore > 70 OR overreachingDetected)`
- Notificação customizada por tipo com título e corpo em pt-BR

---

## PHASE 28: Future Vision — Wearable Ecosystem Expansion

### Passo 263 — Construir stub de Apple Watch companion app

**Arquivo a criar:** `apple-watch/` (diretório separado, se aplicável)
**Detalhes:**
- Por enquanto: apenas documentação e planejamento
- Pesquisar viabilidade com Expo + watchOS
- Stub: código placeholder, não funcional
- README na pasta com roadmap de integração

### Passo 264 — Implementar stub de Wear OS integration

**Arquivo a criar:** `android/wear/` (placeholder)
**Detalhes:**
- Pesquisar: Tiles, Complications, Data Layer API
- Stub placeholder

### Passo 265 — Construir integração com WHOOP API (quando disponível)

**Arquivo a criar:** `src/features/health/whoopClient.ts`
**Detalhes:**
- WHOOP não tem API pública atualmente (apenas para parceiros)
- Preparar estrutura para quando disponível:
  - OAuth2 flow
  - Fetch de recovery, strain, sleep
  - Transformação para formato VythaLab
- Placeholder com documentação

### Passo 266 — Construir integração com Oura API (quando disponível)

**Arquivo a criar:** `src/features/health/ouraClient.ts`
**Detalhes:**
- Oura tem API pessoal (não comercial ampla)
- Estrutura preparada:
  - Personal Access Token
  - Endpoints: sleep, readiness, activity, heart_rate
  - Transformação para formato VythaLab

### Passo 267 — Construir integração com Garmin Connect IQ

**Arquivo a criar:** `src/features/health/garminClient.ts`
**Detalhes:**
- Garmin Health API (requer parceria)
- Estrutura placeholder

### Passo 268 — Construir integração com Fitbit Web API

**Arquivo a criar:** `src/features/health/fitbitClient.ts`
**Detalhes:**
- Fitbit Web API (OAuth 2.0)
- Estrutura preparada:
  - Endpoints: heart_rate, sleep, activities
  - Transformação

### Passo 269 — Implementar placeholder de detecção de stress em tempo real

**Arquivo a criar:** `src/features/health/stressDetector.ts`
**Detalhes:**
- Baseado em HRV (via BLE): baixo HRV + alta FC → possível stress
- Algoritmo simples de placeholder
- Requer hardware com RR intervals (chest strap)

### Passo 270 — Construir dashboard de agregação de wearables

**Integrar no profile.tsx**
**Detalhes:**
- Card "Seus Dispositivos":
  - Lista de wearables conectados com badges de status
  - Fonte de dados primária destacada
  - Conflito de dados: regra de prioridade (ex: chest strap > health connect > manual)

---

## PHASE 29: Future Vision — Lifestyle Calendar

### Passo 271 — Construir integração OAuth Google Calendar

**Arquivo a criar:** `src/features/calendar/googleCalendarClient.ts`
**Detalhes:**
- Instalar: `npx expo install expo-auth-session expo-crypto`
- OAuth 2.0 flow com Google:
  - Configurar no Google Cloud Console
  - Escopos: `calendar.readonly`, `calendar.events.readonly`
  - Expo Auth Session para abrir browser de autenticação
  - Armazenar refresh token
- Fetch de eventos do calendário

### Passo 272 — Implementar stub de Apple Calendar

**Detalhes:**
- iOS apenas — via EventKit
- Placeholder para futuro

### Passo 273 — Construir engine de correlação rotina × biometria

**Arquivo a criar:** `src/features/calendar/routineAnalyzer.ts`
**Detalhes:**
- Função `analyzeCalendarImpact(userId)`:
  - Cruza eventos do calendário com dados biométricos:
    - Dias com muitas reuniões → HRV menor?
    - Viagens → jet lag → piora do sono?
    - Eventos sociais noturnos → sono mais curto?
    - Finais de semana vs dias úteis → padrões diferentes?
  - Usa correlation engine (Phase 17) para detectar padrões
- Insights: "Seu HRV é 8% menor em dias com mais de 4 reuniões"

### Passo 274 — Implementar análise de impacto de viagens e eventos no HRV

**Integrar no routineAnalyzer.ts**
**Detalhes:**
- Detectar eventos de viagem:
  - Eventos "fora do escritório", voos, hotéis
  - Mudança de fuso horário (via localização do evento)
- Correlacionar com:
  - HRV nos dias seguintes
  - Qualidade do sono
  - Recuperação
- Insights: "Após viagens longas (>3h fuso), sua VFC leva em média 2.5 dias para normalizar"

---

## PHASE 30: Freemium & Monetization

### Passo 275 — Configurar RevenueCat para gerenciamento de assinaturas

**Arquivo a criar/editar:** `src/lib/revenueCat.ts`
**Detalhes:**
- Instalar: `npx expo install react-native-purchases`
- Configurar RevenueCat:
  - Criar projeto no RevenueCat
  - Configurar produtos no Google Play Console
  - Conectar RevenueCat ao Google Play
- Inicializar Purchases SDK com API key
- Identificar usuário: `Purchases.logIn(userId)`
- Offerings: Free, Premium (R$39.90/mês), Ultra (R$79.90/mês)

### Passo 276 — Implementar gating de tier de assinatura

**Arquivo a criar:** `src/lib/subscriptionGuard.ts`
**Detalhes:**
- Função `useSubscriptionTier()`:
  - Busca customer info do RevenueCat
  - Retorna: `'free' | 'premium' | 'ultra'`
- HOC `withSubscription(minTier)`:
  - Se tier < minTier: mostra paywall ou bloqueia feature
- Feature flags por tier:
  - Free: dashboard, vitals básicos, treinos ilimitados, corridas, 1 insight/semana, Health Connect
  - Premium (+): Coach IA, análises ilimitadas, fichas, Strain Engine, Overtraining, Timeline, Prediction, Heatmaps, Narrative
  - Ultra (+): Biohacking Lab, Correlation Engine, Biological Age, Realtime coach, Experimentos, Reports 90d, API export

### Passo 277 — Construir componentes de UI do paywall

**Arquivo a criar:** `src/features/settings/components/Paywall.tsx`
**Detalhes:**
- Tela modal ou BottomSheet:
  - Header: "Desbloqueie Todo o Potencial"
  - Cards de comparação dos 3 tiers (lado a lado ou empilhados):
    - Free: R$ 0 — lista de features
    - Premium: R$ 39,90/mês — lista de features + badge "Mais Popular"
    - Ultra: R$ 79,90/mês — lista de features + badge "Elite"
  - Toggle mensal/anual (com desconto anual: "2 meses grátis")
  - Botão CTA para cada tier: "Começar Grátis" / "Assinar Premium" / "Assinar Ultra"
  - Nota: "Cancele a qualquer momento. Preços em reais (R$)."
- Design premium: glass cards, glow no tier selecionado, animações suaves
- Trial: "7 dias grátis" no Premium e Ultra

### Passo 278 — Implementar feature gating por tier

**Integrar em todas as features premium/ultra**
**Detalhes:**
- Em cada tela/feature que requer tier mínimo:
  - Verificar `tier` do hook `useSubscriptionTier`
  - Se tier < required:
    - Mostrar feature com blur/overlay
    - Badge "Premium" ou "Ultra" no canto
    - Toque → abre paywall
  - Se tier >= required: funcionalidade normal
- Features gated:
  - Coach IA (Premium+)
  - Análises ilimitadas (Premium+)
  - Fichas de treino (Premium+)
  - Strain Engine (Premium+)
  - Overtraining Detection (Premium+)
  - Recovery Timeline (Premium+)
  - Prediction Engine (Premium+)
  - Performance Heatmaps (Premium+)
  - Weekly Narrative (Premium+)
  - Biohacking Lab (Ultra)
  - Correlation Engine (Ultra)
  - Biological Age / Recovery Age (Ultra)
  - Realtime coach durante treino (Ultra)
  - Experimentos n=1 (Ultra)
  - Reports 90d (Ultra)
  - API export (Ultra)

### Passo 279 — Construir tela de gerenciamento de assinatura

**Integrar no profile.tsx**
**Detalhes:**
- Card "Sua Assinatura":
  - Tier atual com badge colorido
  - Data de renovação
  - Valor
  - Botão "Gerenciar Assinatura" → abre Google Play Subscriptions
  - Botão "Upgrade para Ultra" / "Downgrade para Premium"
  - Histórico de pagamentos (placeholder)

### Passo 280 — Implementar limites de tier para insights IA

**Arquivo a editar:** `src/features/insights/hooks/useGenerateInsight.ts`
**Detalhes:**
- Hook `useInsightQuota()`:
  - Para usuários Free:
    - Tracking de quantos insights gerados esta semana
    - Limite: 1 por semana (daily_brief ou qualquer análise)
    - Se limite atingido: botão "Gerar" desabilitado + "Limite gratuito atingido. Assine Premium para insights ilimitados."
  - Premium/Ultra: ilimitado
- Contador: "1/1 insight usado esta semana" com barra de progresso

### Passo 281 — Construir prompts de upgrade nos limites de feature

**Integrar nas features gated**
**Detalhes:**
- Quando usuário Free tenta acessar feature Premium:
  - Modal elegante: "Este recurso é exclusivo para assinantes Premium"
  - Preview do que ele está perdendo (screenshot ou animação)
  - Botão "Experimentar 7 dias grátis"
  - Link "Ver todos os planos"
- Tracking de quando mostrar (não spammar)

---

## PHASE 31: Android-Specific Configuration

### Passo 282 — Configurar permissões Android

**Arquivo a editar:** `app.json` (seção `android.permissions`)
**Detalhes:**
- Lista completa de permissões:
  ```json
  "android": {
    "permissions": [
      "ACCESS_FINE_LOCATION",
      "ACCESS_COARSE_LOCATION",
      "BLUETOOTH",
      "BLUETOOTH_ADMIN",
      "BLUETOOTH_CONNECT",
      "BLUETOOTH_SCAN",
      "CAMERA",
      "POST_NOTIFICATIONS",
      "RECEIVE_BOOT_COMPLETED",
      "FOREGROUND_SERVICE",
      "FOREGROUND_SERVICE_HEALTH",
      "FOREGROUND_SERVICE_LOCATION",
      "ACTIVITY_RECOGNITION",
      "health"
    ]
  }
  ```
- Verificar que permissões de runtime são solicitadas no momento adequado (não todas de uma vez)

### Passo 283 — Configurar AndroidManifest.xml para Health Connect

**Arquivo a editar:** `android/app/src/main/AndroidManifest.xml` (via config plugin ou prebuild)
**Detalhes:**
- Adicionar queries para Health Connect:
  ```xml
  <queries>
    <package android:name="com.google.android.apps.healthdata" />
  </queries>
  ```
- Adicionar intent filter para Health Connect permissions:
  ```xml
  <activity>
    <intent-filter>
      <action android:name="android.health.connect.action.HealthConnectSettings" />
    </intent-filter>
  </activity>
  ```

### Passo 284 — Configurar escopos OAuth2 para Google Calendar

**Arquivo a criar:** `src/features/calendar/googleConfig.ts`
**Detalhes:**
- Escopos configurados no Google Cloud Console:
  - `https://www.googleapis.com/auth/calendar.readonly`
  - `https://www.googleapis.com/auth/calendar.events.readonly`
- Android OAuth client ID configurado
- Redirect URI: scheme do Expo Auth Session
- Testar fluxo de autorização

### Passo 285 — Configurar canais de notificação Android

**Arquivo a criar:** `src/features/notifications/notificationChannels.ts`
**Detalhes:**
- Criar canais de notificação no Android:
  1. "Insights IA" — insights diários, narrativa semanal (prioridade: default)
  2. "Coach IA" — respostas do coach, mensagens proativas (prioridade: high)
  3. "Alertas Fisiológicos" — proactive triggers (prioridade: high, vibration, heads-up)
  4. "Metas e Streaks" — conquistas, gamificação (prioridade: default)
  5. "Geral" — sync, updates, etc. (prioridade: low)
- Configurar no app initialization (antes de qualquer notificação)
- Canais permitem que usuário customize notificações nas settings do Android

### Passo 286 — Configurar regras ProGuard para release builds

**Arquivo a criar/editar:** `android/app/proguard-rules.pro`
**Detalhes:**
- Regras para bibliotecas críticas:
  ```
  -keep class com.facebook.react.** { *; }
  -keep class com.facebook.hermes.** { *; }
  -keep class expo.modules.** { *; }
  -keep class com.revenuecat.** { *; }
  -keep class com.polidea.reactnativeble.** { *; }
  -dontwarn com.google.android.gms.**
  ```
- Habilitar minificação no `eas.json` perfil production:
  ```json
  "production": {
    "android": {
      "proguard": true,
      " shrinkResources": true
    }
  }
  ```

### Passo 287 — Construir adaptive icon + notification icons

**Assets a criar:** `assets/adaptive-icon-foreground.png`, `assets/adaptive-icon-background.png`, `assets/notification-icon.png`
**Detalhes:**
- Adaptive icon:
  - Foreground: hexágono VythaLab (108dp × 108dp, safe zone 66dp)
  - Background: gradiente void (#09090B)
- Notification icons:
  - Silhueta branca em fundo transparente (Android 5.0+ usa ícone monocromático)
  - Tamanhos: mdpi (24×24), hdpi (36×36), xhdpi (48×48), xxhdpi (72×72), xxxhdpi (96×96)
- Configurar no `app.json`:
  ```json
  "android": {
    "adaptiveIcon": {
      "foregroundImage": "./assets/adaptive-icon-foreground.png",
      "backgroundColor": "#09090B"
    },
    "notification": {
      "icon": "./assets/notification-icon.png",
      "color": "#7B5CFF"
    }
  }
  ```

### Passo 288 — Configurar deep linking para push notifications

**Arquivo a editar:** `app.json`, `app/_layout.tsx`
**Detalhes:**
- Em `app.json`:
  ```json
  "android": {
    "intentFilters": [
      {
        "action": "VIEW",
        "autoVerify": true,
        "data": [
          {
            "scheme": "vythalab",
            "host": "*",
            "pathPrefix": "/"
          }
        ],
        "category": ["BROWSABLE", "DEFAULT"]
      }
    ]
  }
  ```
- Em `app/_layout.tsx`: configurar linking do Expo Router com scheme `vythalab`
- Testar: `npx uri-scheme open vythalab://recovery?focus=hrv --android`

---

## PHASE 32: Testing & QA

### Passo 289 — Escrever testes unitários para algoritmos de scoring

**Arquivos a criar:** `src/utils/__tests__/readiness.test.ts`, `src/utils/__tests__/bioage.test.ts`, `src/utils/__tests__/metabolism.test.ts`
**Detalhes:**
- Instalar: `npx expo install jest jest-expo @testing-library/react-native`
- Configurar Jest
- Testes:
  - `calculateReadinessScore`: com dados normais, extremos, faltantes
  - `estimateBiologicalAge`: validação contra valores esperados
  - `calculateBMR`: verificar fórmulas Katch-McArdle e Mifflin-St Jeor
  - `estimateTDEE`: verificar com diferentes inputs
  - `calculateMacroTargets`: verificar diferentes objetivos
  - `calculateFatigueScore`: verificar pesos e normalização
  - `calculateStrain`: verificar cardiovascular, muscular, SNC

### Passo 290 — Escrever testes unitários para parser BLE

**Arquivo a criar:** `src/features/ble/__tests__/hrParser.test.ts`
**Detalhes:**
- Testes para `parseHeartRateMeasurement`:
  - Caso 1: uint8, sem RR intervals, sem contact
  - Caso 2: uint16, sem RR intervals, contact detected
  - Caso 3: uint8, com RR intervals, contact detected
  - Caso 4: uint16, com RR intervals, sem contact
  - Caso 5: buffer vazio (erro)
  - Caso 6: valores de FC conhecidos (ex: 60 bpm, 120 bpm, 180 bpm)
- Testes para `rrToHrv`:
  - RR intervals conhecidos → RMSSD esperado
  - Array vazio → 0

### Passo 291 — Escrever testes unitários para cálculos metabólicos

**Arquivo a criar:** `src/utils/__tests__/metabolism.test.ts`
**Detalhes:**
- `calculateBMR`: comparar com calculadoras online conhecidas
- `calculateLeanBodyMass`: verificar com inputs conhecidos
- `calculateFFMI`: verificar faixas de referência
- `estimateBodyFatPct`: US Navy formula, comparar com valores esperados
- `calculateMacroTargets` para cada objetivo, verificar ranges aceitáveis

### Passo 292 — Escrever testes unitários para estatísticas do correlation engine

**Arquivo a criar:** `src/features/correlations/__tests__/correlationEngine.test.ts`
**Detalhes:**
- Testar `discoverCorrelations` com dados sintéticos:
  - Dados com correlação conhecida (r=0.8)
  - Dados sem correlação (r≈0)
  - Dados com correlação negativa (r=-0.6)
  - Mínimo de data points (threshold)
  - Significância estatística (p-value)

### Passo 293 — Escrever testes de integração para queries Supabase

**Arquivos a criar:** `src/features/__tests__/supabase.queries.test.ts`
**Detalhes:**
- Testes de integração (rodam contra Supabase de staging):
  - CRUD profiles
  - Upsert biometric_readings
  - Query recovery_scores com filtros de data
  - Insert workout com exercise e sets (transacional)
  - Cache de insights
  - Goal completions dedup
  - RLS: usuário A não vê dados do usuário B
- Usar Supabase local ou projeto de staging separado
- Seeds de dados de teste

### Passo 294 — Escrever testes de componente

**Arquivos a criar:** `src/design/components/__tests__/`
**Detalhes:**
- Testes de renderização:
  - GlassCard: renderiza children, aplica estilos
  - RingScore: renderiza com score 0, 50, 100
  - MetricDelta: renderiza delta positivo, negativo, zero
  - FactorRow: renderiza com diferentes pesos
  - GlowLineChart: renderiza com dados
  - Button: loading state, disabled state, onPress
  - Badge: variantes filled/outlined, cores
  - Skeleton: dimensões corretas
- Usar `@testing-library/react-native` com `render`
- Snapshot tests opcionais

### Passo 295 — Escrever testes E2E para fluxos críticos

**Ferramenta:** Detox ou Maestro
**Detalhes:**
- Fluxos E2E:
  1. **Onboarding**: instalar app → sign-up → preencher perfil → chegar ao home
  2. **Dashboard**: verificar RingScore, vitais, coach card
  3. **Treino**: iniciar treino livre → adicionar 2 exercícios → preencher sets → concluir
  4. **Corrida**: iniciar corrida → pausar → retomar → encerrar → ver resumo
  5. **Insight**: gerar daily_brief → ver resultado
  6. **Sync**: mockar Health Connect → ver dados no dashboard
  7. **Offline**: desligar internet → usar app → ligar internet → ver sync
- Rodar em emulador Android ou dispositivo físico
- CI: integrar com GitHub Actions (emulador Android)

### Passo 296 — Testar comportamento offline-first

**Teste manual + automatizado**
**Detalhes:**
- Cenários:
  1. Abrir app com internet → dados carregam normalmente
  2. Desligar internet → navegar pelas telas → dados do cache ainda visíveis
  3. Fazer ações offline (registrar treino) → dados salvos localmente
  4. Ligar internet → dados sincronizam automaticamente
  5. Forçar logout enquanto offline → comportamento esperado
  6. Abrir app sem internet (primeira vez, sem cache) → mostrar estados vazios adequados

### Passo 297 — Teste de performance (animação, memória)

**Tarefa de QA**
**Detalhes:**
- Métricas a verificar:
  - Frame rate durante animações (Moti, Reanimated): manter 60fps
  - Tempo de inicialização do app (cold start): < 3 segundos
  - Consumo de memória: < 200MB em uso normal
  - Tamanho do APK: < 100MB
  - Tempo de resposta das edge functions: < 5 segundos
  - React Query cache size
  - Vazamento de memória (memory leak) ao navegar entre telas

### Passo 298 — Auditoria de acessibilidade

**Tarefa de QA**
**Detalhes:**
- Verificar:
  - Contraste de cores (texto vs fundo): WCAG AA mínimo
  - Tamanho mínimo de toque: 48×48 dp (Android guideline)
  - Labels de acessibilidade em todos os componentes interativos
  - Suporte a TalkBack (Android screen reader)
  - Navegação por teclado (se aplicável)
  - Textos escalam com font size do sistema

---

## PHASE 33: Deployment & DevOps

### Passo 299 — Configurar perfil EAS Build produção

**Arquivo a editar:** `eas.json`
**Detalhes:**
- Perfil `production` completo:
  ```json
  "production": {
    "channel": "production",
    "android": {
      "buildType": "app-bundle",
      "image": "default",
      "autoIncrement": true,
      "credentials": {
        "keystore": {
          "keystorePath": "./android/keystore.jks",
          "keystorePassword": "$KEYSTORE_PASSWORD",
          "keyAlias": "$KEY_ALIAS",
          "keyPassword": "$KEY_PASSWORD"
        }
      }
    },
    "env": {
      "EXPO_PUBLIC_SUPABASE_URL": "$EXPO_PUBLIC_SUPABASE_URL",
      "EXPO_PUBLIC_SUPABASE_ANON_KEY": "$EXPO_PUBLIC_SUPABASE_ANON_KEY"
    }
  }
  ```

### Passo 300 — Configurar code signing (Android keystore)

**Comando:** `eas credentials`
**Detalhes:**
- Gerar keystore Android novo (ou usar existente)
- Fazer backup seguro do keystore e senhas
- Configurar no EAS (não commitar keystore no repositório)
- Verificar fingerprint do certificado

### Passo 301 — Build APK/AAB de produção

**Comando:** `eas build --platform android --profile production`
**Detalhes:**
- Verificar que todas as variáveis de ambiente estão configuradas
- Build gera .aab (Android App Bundle) para Google Play
- Opcional: gerar .apk para teste final antes de submeter
- Verificar tamanho do bundle
- Verificar se bundle inclui todas as permissões necessárias

### Passo 302 — Submeter ao Google Play Console

**Tarefa administrativa**
**Detalhes:**
- Criar app no Google Play Console
- Preencher:
  - Nome: VythaLab
  - Descrição curta (80 caracteres) e longa (4000 caracteres)
  - Categoria: Saúde e Fitness
  - Classificação indicativa
  - Política de privacidade (URL)
  - Termos de serviço (URL)
- Upload do .aab
- Configurar preços e produtos (Premium R$39.90, Ultra R$79.90)
- Configurar trial de 7 dias
- Criar listing store:
  - Screenshots (mín 2, recomendado 8): phone + tablet 7" + tablet 10"
  - Feature graphic (1024×500)
  - Ícone (512×512)
- Submeter para revisão (internal testing → closed testing → production)

### Passo 303 — Configurar EAS Update para OTA updates

**Arquivo a editar:** `eas.json`, `app.json`
**Detalhes:**
- Em `app.json`:
  ```json
  "updates": {
    "url": "https://u.expo.dev/<project-id>",
    "enabled": true,
    "fallbackToCacheTimeout": 0
  }
  ```
- Comandos para publicar updates:
  - Dev: `eas update --branch development --message "Description"`
  - Preview: `eas update --branch preview --message "Description"`
  - Production: `eas update --branch production --message "Description"`
- Update não requer nova build (apenas JS bundle)
- Útil para hotfixes, ajustes de UI, etc.

### Passo 304 — Configurar Sentry para crash reporting

**Arquivo a criar/editar:** `app.json`, `src/lib/sentry.ts`
**Detalhes:**
- Instalar: `npx expo install @sentry/react-native sentry-expo`
- Configurar no `app.json`:
  ```json
  "plugins": [
    [
      "@sentry/react-native/expo",
      {
        "organization": "vythalab",
        "project": "vythalab-android",
        "url": "https://sentry.io/"
      }
    ]
  ]
  ```
- Inicializar no `app/_layout.tsx`:
  ```typescript
  Sentry.init({
    dsn: 'https://...',
    tracesSampleRate: 0.2,
    environment: process.env.APP_ENV || 'development',
  });
  ```
- Capturar erros não tratados
- Adicionar breadcrumbs para navegação e ações do usuário

### Passo 305 — Configurar analytics (post-launch)

**Detalhes:**
- Opções: PostHog (open-source, privacy-friendly), Mixpanel, Firebase Analytics
- Eventos a trackear:
  - Onboarding completion rate
  - DAU/WAU/MAU
  - Feature usage (quais telas mais acessadas)
  - Insight generation (quantos por usuário)
  - Sync frequency
  - Subscription conversion rate
  - Churn indicators
- Respeitar privacidade: não trackear dados biométricos individuais

### Passo 306 — Criar pipeline CI/CD (GitHub Actions)

**Arquivo a criar:** `.github/workflows/ci.yml`
**Detalhes:**
- Triggers: push em main, pull requests
- Jobs:
  1. **Lint**: eslint + prettier check
  2. **Type check**: `tsc --noEmit`
  3. **Unit tests**: jest com coverage report
  4. **Build check**: `eas build --platform android --profile preview --non-interactive --no-wait` (valida que build inicia)
- Notificações: Slack/Discord webhook em caso de falha

### Passo 307 — Escrever runbook de deploy

**Arquivo a criar:** `docs/DEPLOY.md`
**Detalhes:**
- Documentar procedimentos:
  1. Como gerar nova build de produção
  2. Como publicar OTA update
  3. Como reverter OTA update
  4. Como promover de preview para production
  5. Como executar migrações de banco
  6. Como atualizar edge functions
  7. Como rotacionar secrets (API keys)
  8. Checklist de lançamento
  9. Contatos de emergência (infra, backend)

---

## PHASE 34: Documentation & Launch

### Passo 308 — Escrever documentação de API das edge functions

**Arquivo a criar:** `docs/API.md`
**Detalhes:**
- Para cada edge function:
  - Nome e propósito
  - Método HTTP
  - Headers (Authorization)
  - Request body (schema)
  - Response body (schema)
  - Exemplo de request/response
  - Erros possíveis
  - Rate limits
- Funções documentadas: daily-brief, generate-insight, weekly-narrative, coach-chat, daily-cron, proactive-insights-cron

### Passo 309 — Escrever documentação do schema do banco de dados

**Arquivo a criar:** `docs/DATABASE.md`
**Detalhes:**
- Diagrama ER (pode ser mermaid ou imagem)
- Descrição de cada tabela:
  - Colunas, tipos, constraints
  - Índices
  - RLS policies
  - Relacionamentos
- Guia de migrações: como criar e aplicar

### Passo 310 — Escrever guia de setup para contribuidores

**Arquivo a criar:** `CONTRIBUTING.md`
**Detalhes:**
- Pré-requisitos: Node 20+, Expo CLI, EAS CLI, Supabase CLI, Android Studio
- Passo a passo para rodar localmente:
  1. Clonar repositório
  2. `npm install`
  3. Configurar `.env`
  4. `npx expo start --dev-client`
- Como rodar em emulador Android
- Como rodar testes
- Estrutura do projeto (overview)
- Convenções de código
- Git workflow (branches, commits, PRs)

### Passo 311 — Escrever política de privacidade (pt-BR)

**Arquivo a criar:** `docs/PRIVACY.md` + página web para Google Play
**Detalhes:**
- Baseado no conteúdo do README (linhas 654-687):
  - Dados coletados
  - Finalidade do uso
  - Dados NÃO coletados/vendidos
  - Segurança (RLS, criptografia, Supabase)
  - Controle do usuário (exportar, revogar, excluir)
  - Retenção de dados
  - Contato do DPO
- Formatar como página web ou PDF para link no Google Play

### Passo 312 — Escrever termos de serviço (pt-BR)

**Arquivo a criar:** `docs/TERMS.md` + página web
**Detalhes:**
- Termos de uso do aplicativo
- Responsabilidades do usuário
- Limitações de responsabilidade (não é dispositivo médico)
- Assinaturas e cancelamento
- Resolução de disputas
- Legislação aplicável (Brasil)

### Passo 313 — Criar assets da listagem na Play Store

**Assets a criar:** pasta `store-assets/`
**Detalhes:**
- Screenshots (8 mín. recomendados):
  - Dashboard com RingScore
  - Recovery com gráficos
  - Coach IA conversando
  - Treino ativo com sets
  - Corrida GPS com mapa
  - Insights com narrativa semanal
  - Digital Twin simulando
  - Timeline animada
- Feature graphic (1024×500 px):
  - Logo + tagline + elementos visuais premium
- Vídeo promocional (opcional, 30-60 segundos):
  - Demo das principais features

### Passo 314 — Preparar checklist de lançamento

**Arquivo a criar:** `docs/LAUNCH_CHECKLIST.md`
**Detalhes:**
- [ ] Todas as migrações aplicadas em produção
- [ ] Edge functions deployadas e testadas
- [ ] RevenueCat configurado com produtos aprovados
- [ ] Sentry configurado
- [ ] Política de privacidade publicada (URL acessível)
- [ ] Termos de serviço publicados (URL acessível)
- [ ] Keystore backup seguro
- [ ] Variáveis de ambiente de produção configuradas
- [ ] Build de produção gerada e testada
- [ ] Google Play Console listing completa
- [ ] Internal testing track com 20+ testadores
- [ ] Closed testing track (se exigido pelo Google)
- [ ] Production track submetida e aprovada
- [ ] Equipe de suporte treinada
- [ ] Canal de feedback configurado (email, Discord, etc.)
- [ ] Monitoramento ativo (Sentry, Supabase logs, RevenueCat)

---

## Resumo de Estimativas

| Fase | Passos | Esforço Estimado (dias) |
|------|--------|-------------------------|
| Phase 0: Scaffolding | 1-14 | 2-3 dias |
| Phase 1: Design System | 15-34 | 5-7 dias |
| Phase 2: Database | 35-54 | 3-4 dias |
| Phase 3: Auth & Edge Functions | 55-67 | 5-7 dias |
| Phase 4: Dashboard | 68-77 | 3-4 dias |
| Phase 5: Recovery | 78-89 | 4-5 dias |
| Phase 6: Timeline | 90-94 | 2-3 dias |
| Phase 7: Training | 95-104 | 4-5 dias |
| Phase 8: Running | 105-111 | 3-4 dias |
| Phase 9: Insights | 112-118 | 2-3 dias |
| Phase 10: Health Connect | 119-126 | 3-4 dias |
| Phase 11: Polish | 127-134 | 2-3 dias |
| Phase 12-15: V2 | 135-165 | 10-14 dias |
| Phase 16-22: V3 | 166-220 | 15-20 dias |
| Phase 23-29: Future | 221-274 | 12-16 dias |
| Phase 30: Freemium | 275-281 | 3-4 dias |
| Phase 31: Android Config | 282-288 | 1-2 dias |
| Phase 32: Testing | 289-298 | 5-7 dias |
| Phase 33: DevOps | 299-307 | 2-3 dias |
| Phase 34: Documentation | 308-314 | 2-3 dias |

**Total estimado (MVP): ~40-50 dias** (Phases 0-11)
**Total estimado (completo): ~90-120 dias** (todas as fases)

---

*Plano gerado em 24/05/2026 baseado no README.md do projeto VythaLab.*
*Última atualização: mesma data.*
]

## ✅ Sua Tarefa Antes de Continuar

Antes de tocar em qualquer código, responda APENAS com:

1. Confirmação de que absorveu o snapshot e o plano.
2. Em qual passo estamos e qual é o próximo a executar.
3. Qualquer inconsistência que você detectou entre o snapshot e o plano.
4. Qualquer arquivo do snapshot que você queira que eu reenvie (caso eu tenha deixado algum de fora).

**NÃO COMECE A CODIFICAR.** Vou te dar o "vai" explicitamente.