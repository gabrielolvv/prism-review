import {
  testActiveRecordLogNamesAreNotSql,
  testAnotherMajorVersionIsNotALookalike,
  testDefiningASwitchDoesNotTurnAChecksOff,
  testExampleAppsMayRunInDebugMode,
  testExampleProjectsAreNotProductionSettings,
  testImportsDoNotTurnOffChecks,
  testMigrationFrameworkCodeIsNotAMigration,
  testMigrationOperationsCountOnlyAsCalls,
  testMinifiedBundlesAreNotReadAsWeakCrypto,
  testOnlyCookiesAreInsecureCookies,
  testPackageMetadataIsNotADependency,
  testPopularPackagesNamedLikeOthersAreNotLookalikes,
  testPublishConfigIsNotADependency,
  testPythonNamesAreNotReadAsRailsInput,
  testQuotedIdentifiersAreNotSqlInjection,
  testReadingTheUmaskIsNotReported,
  testRsaTransformationsAreNotEcb,
  testRubyCommandsWithArgumentListsRunNoShell,
  testSqlFromConstantsAndEscapedNamesIsNotReported,
  testTestDirectoriesAreTests,
  testTranslationCatalogsMayUseDirectionMarks
} from "./unit/corpus-regressions.test.js";
import {
  testUntrustedInputReadsOtherFrameworks,
  testUntrustedInputReportsEachKind,
  testUntrustedInputSkipsFixedTargetsAndGuards
} from "./unit/untrusted-input.test.js";
import {
  testWeakCryptoReadsOtherLanguages,
  testWeakCryptoReportsEachKind,
  testWeakCryptoSkipsSafeUses
} from "./unit/weak-crypto.test.js";
import {
  testInsecureWebConfigReportsCookiesAndDebug,
  testInsecureWebConfigReportsSameSiteNone,
  testInsecureWebConfigReportsCorsWithCredentials,
  testInsecureWebConfigSkipsSafeSettings
} from "./unit/insecure-web-config.test.js";
import {
  testFilePermissionsReportsCodeCalls,
  testFilePermissionsReportsShellAndDocker,
  testFilePermissionsSkipsSafeModes
} from "./unit/file-permissions.test.js";
import {
  testKubernetesRbacReportsClusterWideGrants,
  testKubernetesRbacReportsWildcardsAndEscalation,
  testKubernetesRbacSkipsNarrowRolesAndOtherFiles
} from "./unit/kubernetes-rbac.test.js";
import {
  testInsecureInfrastructureReportsTemplatesAndPolicies,
  testInsecureInfrastructureReportsTerraform,
  testInsecureInfrastructureSkipsSafeSettings
} from "./unit/insecure-infrastructure.test.js";
import {
  testDockerfileRiskOnlyReadsDockerfiles,
  testDockerfileRiskReadsContinuedLinesAndContext,
  testDockerfileRiskReportsEachKind,
  testDockerfileRiskSkipsSafeInstructions
} from "./unit/dockerfile-risk.test.js";
import {
  testScopedNpmPackagesAreDependencyChanges,
  testScopedNpmPackagesGoThroughTheDependencyRules
} from "./unit/scoped-packages.test.js";
import {
  testAiSummaryCannotChangeTheReview,
  testAiSummaryIsOffByDefault,
  testAnthropicProviderAsksForStructuredOutput,
  testAnthropicProviderRejectsRefusalsAndCutOffReplies,
  testFailedSummaryIsReportedInsteadOfThrown,
  testSummaryReplyIsValidatedAndGrounded,
  testSummaryRequestSendsOnlyTheRedactedReviewedDiff,
  testSummaryRequestStaysWithinTheCharacterBudget
} from "./unit/ai-summary.test.js";
import {
  testPaginateFollowsPagesUntilShortBatch,
  testPaginateStopsAtPageLimit,
  testRequestFailsWithStatus,
  testRequestReturnsUndefinedForNoContent,
  testRequestSendsAuthenticatedJson,
  testRequestTruncatesErrorDetails,
  testRequestUsesConfiguredApiUrl,
  testRequestUsesTimeoutSignal,
  testResolveGitHubApiUrlDefaultsToGitHubCom,
  testResolveGitHubApiUrlNormalizesEnterpriseUrls,
  testResolveGitHubApiUrlRejectsInvalidValues
} from "./unit/github-client.test.js";
import {
  testRiskyApiRuleCoversRubyJavaAndPhp,
  testRiskyApiRuleIgnoresRubyJavaAndPhpLookalikes,
  testBlanketSuppressionRuleCoversRubyJavaAndPhp,
  testBlanketSuppressionRuleIgnoresTargetedRubyJavaAndPhp,
  testSkippedTestsRuleCoversRubyJavaAndPhp,
  testSkippedTestsRuleKeepsMarkersInTheirLanguage
} from "./unit/more-languages.test.js";
import {
  testLineRulesCoverCSharp,
  testLineRulesCoverSwift,
  testLineRulesIgnoreCSharpAndSwiftLookalikes
} from "./unit/csharp-swift.test.js";
import {
  testHiddenUnicodeRuleReportsBidiControlsAsHigh,
  testHiddenUnicodeRuleReportsInvisibleCharactersAsWarning,
  testHiddenUnicodeRuleIgnoresLegitimateCharacters,
  testHiddenUnicodeRuleReportsByteOrderMarkInsideAFile,
  testHiddenUnicodeRuleChecksPathsAndRendersThemSafely,
  testHiddenUnicodeRuleIgnoresRemovedLinesAndCanBeDisabled,
  testPromptInjectionFixtureDoesNotChangeTheReview
} from "./unit/hidden-unicode.test.js";
import {
  testParseUnifiedDiffDecodesQuotedPaths,
  testParseUnifiedDiffHandlesPrefixSettings,
  testParseUnifiedDiffRejectsUnrecognizedHeaders,
  testHiddenUnicodeRuleScansOversizedPatches,
  testHiddenUnicodeRuleReportsInvisibleIdentifiers,
  testBlanketSuppressionRuleReportsPhpcsIgnoreFile,
  testRiskyApiRuleReadsRubyEvalAndShellForms,
  testSkippedTestsRuleTellsPestFromLaravel,
  testSkippedTestsRuleReadsCombinedCSharpAttributes
} from "./unit/review-findings-060.test.js";
import {
  testIgnorePathsSkipsNoiseRules,
  testIgnorePathsNeverHidesSecurityFindings,
  testIgnorePathsDefaultsToReviewingEverything
} from "./unit/ignore-paths.test.js";
import {
  testSeverityOverridesChangeFindingsAndRisk,
  testSeverityOverrideOffRemovesARule,
  testSeverityOverridesRejectUnknownRules
} from "./unit/severity-overrides.test.js";
import {
  testLargeDiffOffAlsoSkipsTheSizeCheck,
  testIgnorePathsMatchDotfilesAndRenames,
  testRuleIdListMatchesTheRegisteredRules,
  testRenderMarkdownCapsTheCommentLength
} from "./unit/review-findings-070.test.js";
import {
  testIncompleteReviewRuleReportsMissingFiles,
  testIncompleteReviewRuleIsQuietWhenEveryFileArrived,
  testIncompleteReviewRuleIgnoresAStaleCountBelowGitHubsLimit
} from "./unit/incomplete-review.test.js";
import {
  testWorkflowRiskRuleReportsScriptInjectionAsHigh,
  testWorkflowRiskRuleReportsRiskyTriggersAndPermissions,
  testWorkflowRiskRuleIgnoresSafePatterns,
  testWorkflowRiskRuleChecksCompositeActionsAndCanBeDisabled,
  testWorkflowRiskReportsNewWorkflowsWithoutPermissions,
  testWorkflowRiskReportsTopLevelWritePermissions
} from "./unit/workflow-risk.test.js";
import {
  testWorkflowRiskRuleTreatsEveryMappingValueAsData,
  testWorkflowRiskRuleReadsScriptBlocks,
  testWorkflowRiskRuleReadsScriptBlocksThatStartBeforeTheHunk,
  testWorkflowRiskRuleSeesThroughBracketsFormatAndToJson,
  testWorkflowRiskRuleIgnoresIgnorePaths,
  testWorkflowRiskRuleReportsTriggersOnly
} from "./unit/workflow-risk-review.test.js";
import {
  testDestructiveMigrationRuleReportsEachFramework,
  testDestructiveMigrationRuleIgnoresRollbackSections,
  testDestructiveMigrationRuleUsesTheHunkHeaderForContext,
  testDestructiveMigrationRuleIgnoresSafeChangesAndOtherFiles,
  testDestructiveMigrationRuleCanBeDisabled,
  testDestructiveMigrationRuleReadsMySqlDropsAndCodeAfterARollback,
  testDestructiveMigrationRuleSkipsSqlComments
} from "./unit/destructive-migration.test.js";
import {
  testCredentialFileRuleReportsFilesThatHoldCredentials,
  testCredentialFileRuleReportsSecretsInEnvironmentFiles,
  testCredentialFileRuleReportsPackageManagerTokens,
  testCredentialFileRuleIgnoresExamplesTestsAndPublicFiles,
  testCredentialFileRuleSkipsDeletionsAndSeesIgnoredPaths,
  testCredentialFileRuleReadsValuesBeforeRedaction,
  testCredentialFileRuleCanBeDisabled
} from "./unit/credential-file.test.js";
import {
  testLockfileSourceRuleReportsEachEcosystem,
  testLockfileSourceRuleReadsEverySupportedFile,
  testLockfileSourceRuleAllowsRegistriesAndLocalPackages,
  testLockfileSourceRuleTellsGemfileGitSectionsApart,
  testLockfileSourceRuleUsesAllowedSources,
  testLockfileSourceRuleReadsPatchesBeforeTheSizeLimitAndRedaction,
  testLockfileSourceRuleCanBeDisabled,
  testLockfileSourceRuleSeesIgnoredLockfiles,
  testLockfileSourceRuleReadsOlderAndNewerFormats,
  testLockfileSourceRuleReadsPyprojectSources
} from "./unit/lockfile-source.test.js";
import {
  testRemoteScriptRuleReportsDownloadedScriptsThatRun,
  testRemoteScriptRuleIgnoresDownloadsThatDoNotRun,
  testRemoteScriptRuleCanBeDisabled,
  testRemoteScriptRuleJoinsContinuedLines
} from "./unit/remote-script.test.js";
import {
  testUnpinnedActionRuleReportsTagsBranchesAndImages,
  testUnpinnedActionRuleSkipsCommentsOtherFilesAndAllowedOwners,
  testUnpinnedActionRuleSeesIgnoredFilesAndCanBeDisabled
} from "./unit/unpinned-action.test.js";
import {
  testPrivilegedContainerRuleReportsHostAccess,
  testPrivilegedContainerRuleIgnoresHardenedAndUnrelatedSettings,
  testPrivilegedContainerRuleCanBeDisabled
} from "./unit/privileged-container.test.js";
import {
  testPublicExposureRuleReportsOpenPortsAndPublicStorage,
  testPublicExposureRuleAllowsPublicWebAndPrivateRanges,
  testPublicExposureRuleCanBeDisabled
} from "./unit/public-exposure.test.js";
import {
  testDisabledSecurityCheckRuleReportsEachLanguage,
  testDisabledSecurityCheckRuleIgnoresSafeCodeDocsAndTests,
  testDisabledSecurityCheckRuleCanBeDisabled
} from "./unit/disabled-security-check.test.js";
import {
  testSqlInjectionRuleReportsSqlBuiltFromValues,
  testSqlInjectionRuleIgnoresParameterizedQueries,
  testSqlInjectionRuleCanBeDisabled
} from "./unit/sql-injection.test.js";
import {
  testInlineSuppressionMovesAcknowledgedFindingsOut,
  testInlineSuppressionNeedsEveryLineARuleAndAReason,
  testInlineSuppressionCannotHideSecurityRules,
  testInlineSuppressionIsListedInTheComment,
  testInlineSuppressionSharesTheCommentSizeLimit
} from "./unit/inline-suppression.test.js";
import {
  testRenderJsonKeepsEveryField,
  testRenderSarifMapsFindingsForCodeScanning,
  testRenderSarifRanksSecurityRulesAndListsEveryLine
} from "./unit/output-formats.test.js";
import {
  testEveryRuleHasAnArea,
  testRenderMarkdownGroupsFindingsByArea,
  testRenderMarkdownListsOneAreaWithoutGroups,
  testRenderMarkdownCountsFindingsLeftOutOfGroups
} from "./unit/finding-areas.test.js";
import {
  testReviewStateRoundTripsAndIgnoresLineNumbers,
  testReviewStateKeepsFileNamesOut,
  testReviewStateRejectsAnythingMalformed,
  testReviewStateGivesUpPastItsLimit,
  testRenderMarkdownMarksNewFindings,
  testRenderMarkdownLeavesRoomForTheRecord
} from "./unit/review-state.test.js";
import {
  testEveryRuleHasAChecklistQuestion,
  testChecklistAsksAboutTheFindings,
  testChecklistFallsBackToGeneralQuestions,
  testChecklistAddsTheRepositoryQuestions,
  testChecklistSharesTheCommentSizeLimit
} from "./unit/checklist.test.js";
import {
  testCodeOwnersFollowGitHubPatterns,
  testCodeOwnersSkipLinesGitHubCannotRead,
  testRenderMarkdownNamesOwnersWithoutMentioningThem
} from "./unit/code-owners.test.js";
import {
  testGeneratedFilesAreLeftOutOfNoiseRulesOnly,
  testGitAttributesFollowGitRules,
  testGitAttributesTreatLinguistsVendoredPathsAsVendored
} from "./unit/git-attributes.test.js";
import {
  testReviewControlChangeCannotBeHidden,
  testReviewControlChangeReportsCodeOwners,
  testReviewControlChangeReportsGeneratedMarkers
} from "./unit/review-control-change.test.js";
import {
  testLookalikeDependencyRuleReportsTyposquats,
  testLookalikeDependencyRuleSkipsKnownAndUnrelatedNames,
  testOneEditApart
} from "./unit/lookalike-dependency.test.js";
import {
  testDependencyChangesAcrossManifests,
  testDependencyChangesAreListedInTheReview,
  testDependencyChangesShareTheCommentSizeLimit
} from "./unit/dependency-changes.test.js";
import {
  testRiskyDependencyVersionLeavesBoundedChangesAlone,
  testRiskyDependencyVersionReportsOlderAndOpenVersions
} from "./unit/risky-dependency-version.test.js";
import {
  testFindLockfilesListsOnlyTheDirectoriesItNeeds,
  testStaleLockfileAcceptsUpdatedOrMissingLockfiles,
  testStaleLockfileReportsManifestsWithoutTheirLockfile
} from "./unit/stale-lockfile.test.js";
import { testGoModulesAreReadFromGoMod, testGoModulesGoThroughTheDependencyRules } from "./unit/go-modules.test.js";
import {
  testComposerAndNuGetGoThroughTheDependencyRules,
  testComposerAndNuGetManifestsAreRead
} from "./unit/composer-nuget.test.js";
import {
  testGradleDependenciesAreRead,
  testMavenAndGradleGoThroughTheDependencyRules,
  testMavenDependenciesAreReadAcrossLines
} from "./unit/maven-gradle.test.js";
import { testRulePatternsStayLinearOnLongLines } from "./unit/pattern-performance.test.js";
import {
  testPathOverridesChangeSeverityForMatchingFiles,
  testPathOverridesRejectUnknownRulesAndEmptyPaths
} from "./unit/path-overrides.test.js";
import {
  testEncodedPromptInjectionDoesNotChangeTheReview,
  testTagCharacterInstructionsAreReportedAndNotEchoed
} from "./unit/prompt-injection.test.js";
import {
  testPlanLineCommentsCreatesUpdatesAndResolves,
  testPlanLineCommentsKeepsResolvedCommentsQuietAndCapsTheCount,
  testRenderLineCommentEscapesFindingText
} from "./unit/line-comments.test.js";
import {
  testConfigurationDocsListEveryRuleByArea,
  testConfigurationDocsNameEveryRule,
  testEveryRuleLinksToItsDocumentation,
  testInstallExamplesPinTheCurrentVersion,
  testReadmeListsEveryRule
} from "./unit/docs.test.js";
import {
  testRiskyApiRuleCanBeDisabled,
  testRiskyApiRuleCoversAliasesAndShellForms,
  testRiskyApiRuleIgnoresDefinitionsAndSafeLoaders,
  testRiskyApiRuleSkipsCommentsDocstringsAndMinifiedLines,
  testRiskyApiRuleIgnoresLookalikes,
  testRiskyApiRuleReportsASingleCall,
  testRiskyApiRuleReportsEachLanguage,
  testRiskyApiRuleSkipsTestsDocsAndRemovedLines
} from "./unit/risky-api.test.js";
import {
  testConfigNeverFailsByDefault,
  testDescribeFailureNamesThreshold,
  testFailingFindingsFollowsThreshold
} from "./unit/check-outcome.test.js";
import {
  testConfigChangeRuleFlagsDefaultConfig,
  testConfigChangeRuleFlagsRenamedConfig,
  testConfigChangeRuleUsesConfiguredPath
} from "./unit/config-change.test.js";
import {
  testFetchRepositoryFileDecodesContent,
  testFetchRepositoryFilePropagatesOtherErrors,
  testFetchRepositoryFileRejectsDirectories,
  testFetchRepositoryFileRejectsSymlinksAndSubmodules,
  testFetchRepositoryFileRejectsUnreadableContent,
  testFetchRepositoryFileReturnsUndefinedWhenMissing
} from "./unit/fetch-repository-file.test.js";
import { testFetchPullRequestFilesNormalizesResponse } from "./unit/fetch-pull-request.test.js";
import {
  testReadInputsDefaultsConfigPath,
  testReadInputsNormalizesConfigPath,
  testReadInputsReadsRunnerVariableNames,
  testReadInputsRejectsPathsOutsideRepository
} from "./unit/inputs.test.js";
import {
  testLoadBaseBranchConfigFollowsExtends,
  testLoadBaseBranchConfigNamesBaseCommitInErrors,
  testLoadBaseBranchConfigParsesBaseFile,
  testLoadBaseBranchConfigRejectsBadExtends,
  testLoadBaseBranchConfigReturnsUndefinedWhenMissing
} from "./unit/load-base-config.test.js";
import {
  testParseConfigAppliesDefaults,
  testParseConfigLabelsRootErrors,
  testParseConfigReportsSourceAndField,
  testParseConfigReportsYamlErrors,
  testParseConfigFillsNestedDefaults,
  testParseConfigTreatsEmptyFileAsDefaults
} from "./unit/load-config.test.js";
import {
  testLimitPatchSizesCountsBytes,
  testLimitPatchSizesOmitsOversizedPatches,
  testOversizedPatchRuleReportsOmittedPatches
} from "./unit/limit-patches.test.js";
import {
  testParseUnifiedDiff,
  testParseUnifiedDiffReadsRenameSourceFromRenameLine,
  testParseUnifiedDiffRecordsRenameSource
} from "./unit/parse-unified-diff.test.js";
import { testPrepareChangedFilesLimitsThenRedacts } from "./unit/prepare-changed-files.test.js";
import {
  testAppendModeAlwaysCreatesComment,
  testUpsertCreatesCommentWhenMarkerIsMissing,
  testUpsertIgnoresBotCommentsWithoutLeadingMarker,
  testUpsertIgnoresMarkerInHumanComments,
  testUpsertModeUpdatesExistingComment,
  testUpsertUpdatesExistingComment,
  testUpsertUpdatesMostRecentMarkerComment
} from "./unit/publish-comment.test.js";
import {
  testAllowlistDoesNotShieldOtherSecrets,
  testConfigRejectsInvalidAllowlistPattern,
  testPrepareChangedFilesAppliesAllowlist,
  testRedactChangedFilesDoesNotMutateOriginal,
  testRedactSecrets,
  testRedactSecretsKeepsEveryLine,
  testRedactSecretsKeepsAllowlistedAssignments,
  testRedactSecretsKeepsAllowlistedValues
} from "./unit/redact-secrets.test.js";
import {
  testConfigDisablesAnnotationsByDefault,
  testRenderAnnotationsEscapesPullRequestContent,
  testRenderAnnotationsHidesInfoByDefault,
  testRenderAnnotationsIncludesLineAndRecommendation,
  testRenderAnnotationsMapsSeverityToCommands,
  testRenderAnnotationsSkipsFindingsWithoutFile
} from "./unit/render-annotations.test.js";
import {
  testRenderMarkdown,
  testRenderMarkdownEscapesFindingText,
  testRenderMarkdownFencesBackticksInPaths,
  testRenderMarkdownHidesLowSeverityByDefault,
  testRenderMarkdownKeepsHostilePathsInert,
  testRenderMarkdownIncludesLowSeverityWhenEnabled
} from "./unit/render-markdown.test.js";
import {
  testBlanketSuppressionRuleCanBeDisabled,
  testBlanketSuppressionRuleChecksMarkersInTheirLanguage,
  testBlanketSuppressionRuleIgnoresRemovedLines,
  testBlanketSuppressionRuleSkipsPythonMarkersWithOneUse,
  testBlanketSuppressionRuleIgnoresTargetedSuppressions,
  testBlanketSuppressionRuleReportsEachLanguage
} from "./unit/blanket-suppression.test.js";
import {
  testSecretLoggingCanBeDisabled,
  testSecretLoggingReadsEachLanguage,
  testSecretLoggingReportsOneFindingPerFile,
  testSecretLoggingSeesLinesRedactionRewrites,
  testSecretLoggingSkipsDescriptionsOfSecrets,
  testSecretLoggingSkipsTestsDocsAndOtherFiles
} from "./unit/secret-logging.test.js";
import {
  testUrlCredentialsCanBeDisabled,
  testUrlCredentialsReadsEachKindOfFile,
  testUrlCredentialsRedactsThePassword,
  testUrlCredentialsReportsOneFindingPerFile,
  testUrlCredentialsSkipsExamplesAndReferences,
  testUrlCredentialsSkipsTestsDocsAndCredentialFiles
} from "./unit/url-credentials.test.js";
import {
  testUnescapedHtmlCanBeDisabled,
  testUnescapedHtmlReadsEachTemplateEngine,
  testUnescapedHtmlReportsOneFindingPerFile,
  testUnescapedHtmlSkipsTestsDocsAndOtherFiles,
  testUnescapedHtmlSkipsTextAndEscapedValues
} from "./unit/unescaped-html.test.js";
import {
  testTimingUnsafeComparisonCanBeDisabled,
  testTimingUnsafeComparisonReadsEachLanguage,
  testTimingUnsafeComparisonReportsOneFindingPerFile,
  testTimingUnsafeComparisonSeesLinesRedactionRewrites,
  testTimingUnsafeComparisonSkipsOtherComparisons,
  testTimingUnsafeComparisonSkipsTestsAndLanguageTooling
} from "./unit/timing-unsafe-comparison.test.js";
import {
  testPostMessageOriginCanBeDisabled,
  testPostMessageOriginReadsEachForm,
  testPostMessageOriginReportsOneFindingPerFile,
  testPostMessageOriginSkipsCheckedAndOtherMessages,
  testPostMessageOriginSkipsTestsAndServerFiles
} from "./unit/postmessage-origin.test.js";
import {
  testNosqlInjectionCanBeDisabled,
  testNosqlInjectionReadsEachForm,
  testNosqlInjectionReportsOneFindingPerFile,
  testNosqlInjectionSkipsCastAndTextValues,
  testNosqlInjectionSkipsTestsAndOtherFiles
} from "./unit/nosql-injection.test.js";
import {
  testTemplateInjectionCanBeDisabled,
  testTemplateInjectionReadsEachEngine,
  testTemplateInjectionReportsOneFindingPerFile,
  testTemplateInjectionSkipsRequestValuesPassedAsVariables,
  testTemplateInjectionSkipsTestsAndDocs
} from "./unit/template-injection.test.js";
import {
  testPrototypePollutionCanBeDisabled,
  testPrototypePollutionReadsEachForm,
  testPrototypePollutionReportsOneFindingPerFile,
  testPrototypePollutionSkipsGuardedAndShallowCopies,
  testPrototypePollutionSkipsTestsAndOtherFiles
} from "./unit/prototype-pollution.test.js";
import {
  testLdapXpathInjectionCanBeDisabled,
  testLdapXpathInjectionReadsEachLanguage,
  testLdapXpathInjectionReportsOneFindingPerFile,
  testLdapXpathInjectionSkipsEscapedAndBoundValues,
  testLdapXpathInjectionSkipsTestsAndOtherFiles
} from "./unit/ldap-xpath-injection.test.js";
import {
  testUploadFilenameCanBeDisabled,
  testUploadFilenameReadsEachFramework,
  testUploadFilenameReportsOneFindingPerFile,
  testUploadFilenameSkipsReducedAndGeneratedNames,
  testUploadFilenameSkipsTestsAndDocs
} from "./unit/upload-filename.test.js";
import {
  testReflectedXssCanBeDisabled,
  testReflectedXssReadsEachFramework,
  testReflectedXssReportsOneFindingPerFile,
  testReflectedXssSkipsEscapedAndNonHtmlResponses,
  testReflectedXssSkipsTestsAndDocs
} from "./unit/reflected-xss.test.js";
import {
  testLogInjectionCanBeDisabled,
  testLogInjectionReadsEachLanguage,
  testLogInjectionReportsOneFindingPerFile,
  testLogInjectionSkipsCleanedAndStructuredValues,
  testLogInjectionSkipsTestsAndOtherFiles
} from "./unit/log-injection.test.js";
import {
  testStaticIvCanBeDisabled,
  testStaticIvReadsEachLibrary,
  testStaticIvReportsOneFindingPerFile,
  testStaticIvSkipsRandomIvs,
  testStaticIvSkipsTestsAndDocs
} from "./unit/static-iv.test.js";
import {
  testPlaintextPasswordCanBeDisabled,
  testPlaintextPasswordReadsEachLanguage,
  testPlaintextPasswordReportsOneFindingPerFile,
  testPlaintextPasswordSkipsHashesAndOtherChecks,
  testPlaintextPasswordSkipsTestsAndOtherFiles
} from "./unit/plaintext-password.test.js";
import {
  testAdminRouteAuthReadsEachFramework,
  testAdminRouteAuthReportsOneFindingPerFile,
  testAdminRouteAuthReportsUnguardedRoutesNextToGuardedOnes,
  testAdminRouteAuthSkipsGuardedRoutes,
  testAdminRouteAuthSkipsTestsAndCanBeDisabled
} from "./unit/admin-route-auth.test.js";
import {
  testZipSlipReadsEachLanguage,
  testZipSlipReportsOneFindingPerFile,
  testZipSlipSkipsCheckedPaths,
  testZipSlipSkipsTestsAndCanBeDisabled
} from "./unit/zip-slip.test.js";
import {
  testRegexInjectionReadsEachLanguage,
  testRegexInjectionReportsOneFindingPerFile,
  testRegexInjectionSkipsEscapedAndFixedPatterns,
  testRegexInjectionSkipsTestsAndCanBeDisabled
} from "./unit/regex-injection.test.js";
import {
  testElectronSecurityReadsEachSetting,
  testElectronSecurityReportsOneFindingPerFile,
  testElectronSecuritySkipsSafeSettingsAndOtherTools,
  testElectronSecuritySkipsTestsAndCanBeDisabled
} from "./unit/electron-security.test.js";
import {
  testUnsafeReflectionReadsEachLanguage,
  testUnsafeReflectionReportsOneFindingPerFile,
  testUnsafeReflectionSkipsFixedTablesAndAllowlists,
  testUnsafeReflectionSkipsTestsAndCanBeDisabled
} from "./unit/unsafe-reflection.test.js";
import {
  testCommandInjectionReadsEachLanguage,
  testCommandInjectionReportsOneFindingPerFile,
  testCommandInjectionSkipsArgumentsAndQuotedValues,
  testCommandInjectionSkipsTestsAndCanBeDisabled
} from "./unit/command-injection.test.js";
import {
  testWeakPasswordHashingReadsEachLanguage,
  testWeakPasswordHashingReportsOneFindingPerFile,
  testWeakPasswordHashingSkipsEnoughWorkAndUnknownValues,
  testWeakPasswordHashingSkipsTestsAndCanBeDisabled
} from "./unit/weak-password-hashing.test.js";
import {
  testHardcodedSessionSecretReadsEachFramework,
  testHardcodedSessionSecretReportsOneFindingPerFile,
  testHardcodedSessionSecretSeesLinesRedactionRewrites,
  testHardcodedSessionSecretSkipsKeysFromElsewhere,
  testHardcodedSessionSecretSkipsSamplesAndCanBeDisabled
} from "./unit/hardcoded-session-secret.test.js";
import {
  testJwtWithoutExpiryReadsEachLibrary,
  testJwtWithoutExpiryReportsOneFindingPerFile,
  testJwtWithoutExpirySeesLinesRedactionRewrites,
  testJwtWithoutExpirySkipsTestsAndCanBeDisabled,
  testJwtWithoutExpirySkipsTokensThatExpire
} from "./unit/jwt-without-expiry.test.js";
import {
  testWeakTlsReadsEachLanguage,
  testWeakTlsReportsOneFindingPerFile,
  testWeakTlsSkipsCurrentSettings,
  testWeakTlsSkipsTestsAndCanBeDisabled
} from "./unit/weak-tls.test.js";
import {
  testSecurityHeadersReadsEachFramework,
  testSecurityHeadersReportsEveryKindWhenAllHeadersAreOff,
  testSecurityHeadersReportsOneFindingPerFile,
  testSecurityHeadersSkipsStrongSettings,
  testSecurityHeadersSkipsTestsAndCanBeDisabled
} from "./unit/security-headers.test.js";
import {
  testDebugEndpointReadsEachKind,
  testDebugEndpointReportsOneFindingPerFile,
  testDebugEndpointSkipsSafeSettings,
  testDebugEndpointSkipsTestsAndCanBeDisabled
} from "./unit/debug-endpoint.test.js";
import {
  testMobileSecurityReadsEachPlatform,
  testMobileSecurityReportsOneFindingPerFile,
  testMobileSecuritySkipsGuardedAndSafeSettings,
  testMobileSecuritySkipsTestsAndCanBeDisabled
} from "./unit/mobile-security.test.js";
import {
  testInsecureTempFileReadsEachLanguage,
  testInsecureTempFileReportsOneFindingPerFile,
  testInsecureTempFileSkipsSafeCalls,
  testInsecureTempFileSkipsTestsAndCanBeDisabled
} from "./unit/insecure-temp-file.test.js";
import {
  testPublicEnvSecretReadsEachFramework,
  testPublicEnvSecretReportsOneFindingPerFile,
  testPublicEnvSecretSeesLinesRedactionRewrites,
  testPublicEnvSecretSkipsPublicValues,
  testPublicEnvSecretSkipsTestsAndCanBeDisabled
} from "./unit/public-env-secret.test.js";
import {
  testHostHeaderReadsEachFramework,
  testHostHeaderReportsOneFindingPerFile,
  testHostHeaderSkipsSafeUses,
  testHostHeaderSkipsTestsAndCanBeDisabled
} from "./unit/host-header.test.js";
import {
  testUnsafeHtmlConfigReadsEachLibrary,
  testUnsafeHtmlConfigReportsOneFindingPerFile,
  testUnsafeHtmlConfigSkipsSafeSettings,
  testUnsafeHtmlConfigSkipsTestsAndCanBeDisabled
} from "./unit/unsafe-html-config.test.js";
import {
  testWebsocketOriginReadsEachFramework,
  testWebsocketOriginReportsOneFindingPerFile,
  testWebsocketOriginSkipsOriginChecks,
  testWebsocketOriginSkipsTestsAndCanBeDisabled
} from "./unit/websocket-origin.test.js";
import {
  testWeakPasswordPolicyReadsEachFramework,
  testWeakPasswordPolicyReportsOneFindingPerFile,
  testWeakPasswordPolicySkipsStrongPolicies,
  testWeakPasswordPolicySkipsTestsAndCanBeDisabled
} from "./unit/weak-password-policy.test.js";
import {
  testRequestSizeLimitReadsEachServer,
  testRequestSizeLimitReportsOneFindingPerFile,
  testRequestSizeLimitSkipsBoundedLimits,
  testRequestSizeLimitSkipsTestsAndCanBeDisabled
} from "./unit/request-size-limit.test.js";
import {
  testTokenStorageReadsEachPlatform,
  testTokenStorageReportsOneFindingPerFile,
  testTokenStorageSeesLinesRedactionRewrites,
  testTokenStorageSkipsOtherValues,
  testTokenStorageSkipsTestsAndCanBeDisabled
} from "./unit/token-storage.test.js";
import {
  testLongSessionReadsEachFramework,
  testLongSessionReportsOneFindingPerFile,
  testLongSessionSeesLinesRedactionRewrites,
  testLongSessionSkipsShortAndLongByDesign,
  testLongSessionSkipsTestsAndCanBeDisabled
} from "./unit/long-session.test.js";
import {
  testOpenAccessReadsEachFramework,
  testOpenAccessReportsOneFindingPerFile,
  testOpenAccessSkipsScopedAccess,
  testOpenAccessSkipsTestsAndCanBeDisabled
} from "./unit/open-access.test.js";
import {
  testBruteForceProtectionReadsEachFramework,
  testBruteForceProtectionReportsOneFindingPerFile,
  testBruteForceProtectionSkipsActiveLimits,
  testBruteForceProtectionSkipsTestsAndCanBeDisabled
} from "./unit/brute-force-protection.test.js";
import {
  testSshHostKeyReadsEachTool,
  testSshHostKeyReportsOneFindingPerFile,
  testSshHostKeySkipsCheckedConnections,
  testSshHostKeySkipsTestsAndCanBeDisabled
} from "./unit/ssh-host-key.test.js";
import {
  testGrpcPlaintextReadsEachLanguage,
  testGrpcPlaintextReportsOneFindingPerFile,
  testGrpcPlaintextSkipsLocalAndChosenPlaintext,
  testGrpcPlaintextSkipsTestsAndCanBeDisabled
} from "./unit/grpc-plaintext.test.js";
import {
  testServiceAuthDisabledReadsEachService,
  testServiceAuthDisabledReportsOneFindingPerFile,
  testServiceAuthDisabledSkipsAuthenticatedAndThrowawaySetups,
  testServiceAuthDisabledSkipsTestsAndCanBeDisabled
} from "./unit/service-auth-disabled.test.js";
import {
  testErrorDetailsReadsEachFrameworkAndSetting,
  testErrorDetailsReportsOneFindingPerFile,
  testErrorDetailsSkipsGuardedAndSafeCode,
  testErrorDetailsSkipsTestsAndCanBeDisabled
} from "./unit/error-details.test.js";
import {
  testSubresourceIntegrityReadsEachKindOfPage,
  testSubresourceIntegrityReportsOneFindingPerFile,
  testSubresourceIntegritySkipsHashedAndOtherFiles,
  testSubresourceIntegritySkipsTestsAndCanBeDisabled
} from "./unit/subresource-integrity.test.js";
import {
  testDirectoryListingReadsEachServer,
  testDirectoryListingReportsOneFindingPerFile,
  testDirectoryListingSkipsListingOffAndGuardedCode,
  testDirectoryListingSkipsTestsAndCanBeDisabled
} from "./unit/directory-listing.test.js";
import {
  testWeakKeySizeReadsEachLanguageAndTool,
  testWeakKeySizeReportsOneFindingPerFile,
  testWeakKeySizeSkipsStrongKeysAndOtherSizes,
  testWeakKeySizeSkipsTestsAndCanBeDisabled
} from "./unit/weak-key-size.test.js";
import {
  testSpoofableClientIpReadsEachPlatform,
  testSpoofableClientIpReportsOneFindingPerFile,
  testSpoofableClientIpSkipsTestsAndCanBeDisabled,
  testSpoofableClientIpSkipsTrustedProxiesAndOtherReads
} from "./unit/spoofable-client-ip.test.js";
import {
  testHardcodedCryptoKeyCanBeDisabled,
  testHardcodedCryptoKeyFindsKeysBeforeRedaction,
  testHardcodedCryptoKeyReadsEachLibrary,
  testHardcodedCryptoKeyReportsOneFindingPerFile,
  testHardcodedCryptoKeySkipsKeysFromOutsideTheCode
} from "./unit/hardcoded-crypto-key.test.js";
import {
  testDatabaseTlsDisabledReadsEachDriver,
  testDatabaseTlsDisabledReportsOneFindingPerFile,
  testDatabaseTlsDisabledSkipsLocalAndSecureConnections,
  testDatabaseTlsDisabledSkipsTestsAndCanBeDisabled
} from "./unit/database-tls-disabled.test.js";
import {
  testPlaintextCredentialsCanBeDisabled,
  testPlaintextCredentialsReadsEachClient,
  testPlaintextCredentialsReportsOneFindingPerFile,
  testPlaintextCredentialsSkipsTlsAndLocalServers
} from "./unit/plaintext-credentials.test.js";
import {
  testWeakOauthFlowCanBeDisabled,
  testWeakOauthFlowReadsEachSetting,
  testWeakOauthFlowReportsOneFindingPerFile,
  testWeakOauthFlowSkipsTheCodeFlowAndOtherSettings
} from "./unit/weak-oauth-flow.test.js";
import {
  testStaticRootExposureReadsEachFramework,
  testStaticRootExposureReportsOneFindingPerFile,
  testStaticRootExposureSkipsPublicFolders,
  testStaticRootExposureSkipsTestsAndCanBeDisabled
} from "./unit/static-root-exposure.test.js";
import {
  testHostPathMountReadsEachFormat,
  testHostPathMountReportsOneFindingPerFile,
  testHostPathMountSkipsNarrowPathsAndOtherSetups,
  testHostPathMountSkipsTestsAndCanBeDisabled
} from "./unit/host-path-mount.test.js";
import {
  testInsecurePackageSourceReadsEachManager,
  testInsecurePackageSourceReportsOneFindingPerFile,
  testInsecurePackageSourceSkipsCheckedSourcesAndOtherCommands,
  testInsecurePackageSourceSkipsTestsAndCanBeDisabled
} from "./unit/insecure-package-source.test.js";
import {
  testUnauthenticatedFunctionCanBeDisabled,
  testUnauthenticatedFunctionReadsEachPlatform,
  testUnauthenticatedFunctionReportsOneFindingPerFile,
  testUnauthenticatedFunctionSkipsAuthenticatedFunctions
} from "./unit/unauthenticated-function.test.js";
import {
  testDevConsoleExposedReadsEachFramework,
  testDevConsoleExposedReportsOneFindingPerFile,
  testDevConsoleExposedSkipsSafeSettings,
  testDevConsoleExposedSkipsTestsAndCanBeDisabled,
  testDevConsoleExposedWarnsForTheH2ConsoleAlone
} from "./unit/dev-console-exposed.test.js";
import {
  testSshServerConfigReadsEachWriter,
  testSshServerConfigReportsEmptyPasswordsAsHigh,
  testSshServerConfigReportsOneFindingPerFile,
  testSshServerConfigSkipsSafeSettings,
  testSshServerConfigSkipsTestsAndCanBeDisabled
} from "./unit/ssh-server-config.test.js";
import {
  testUnconfinedContainerReadsEachSetting,
  testUnconfinedContainerReportsOneFindingPerFile,
  testUnconfinedContainerSkipsConfinedContainers,
  testUnconfinedContainerSkipsTestsAndCanBeDisabled
} from "./unit/unconfined-container.test.js";
import {
  testMeshMtlsDisabledReadsEachMesh,
  testMeshMtlsDisabledReportsOneFindingPerFile,
  testMeshMtlsDisabledSkipsStrictMeshes,
  testMeshMtlsDisabledSkipsTestsAndCanBeDisabled
} from "./unit/mesh-mtls-disabled.test.js";
import {
  testOpsToolAuthReadsEachTool,
  testOpsToolAuthReportsCodeExecutionAsHigh,
  testOpsToolAuthReportsOneFindingPerFile,
  testOpsToolAuthSkipsSafeSettings,
  testOpsToolAuthSkipsTestsAndCanBeDisabled
} from "./unit/ops-tool-auth.test.js";
import {
  testPublicClusterApiReadsEachPlatform,
  testPublicClusterApiReportsOneFindingPerFile,
  testPublicClusterApiSkipsLimitedApis,
  testPublicClusterApiSkipsTestsAndCanBeDisabled
} from "./unit/public-cluster-api.test.js";
import {
  testBrokerPlaintextAuthReadsEachBroker,
  testBrokerPlaintextAuthReportsOneFindingPerFile,
  testBrokerPlaintextAuthSkipsSafeConnections,
  testBrokerPlaintextAuthSkipsTestsAndCanBeDisabled
} from "./unit/broker-plaintext-auth.test.js";
import {
  testPublicResourcePolicyReadsEachFormat,
  testPublicResourcePolicyReportsOneFindingPerFile,
  testPublicResourcePolicySkipsLimitedPolicies,
  testPublicResourcePolicySkipsTestsAndCanBeDisabled,
  testPublicResourcePolicyWarnsForReadOnlyAccess
} from "./unit/public-resource-policy.test.js";
import {
  testPlainHttpEndpointReadsEachPlatform,
  testPlainHttpEndpointReportsOneFindingPerFile,
  testPlainHttpEndpointSkipsRedirectsAndHttps,
  testPlainHttpEndpointSkipsTestsAndCanBeDisabled
} from "./unit/plain-http-endpoint.test.js";
import {
  testUnpinnedDeployImageReadsEachPlatform,
  testUnpinnedDeployImageReportsOneFindingPerFile,
  testUnpinnedDeployImageSkipsPinnedImages,
  testUnpinnedDeployImageSkipsTestsAndCanBeDisabled
} from "./unit/unpinned-deploy-image.test.js";
import {
  testSamlValidationDisabledReadsEachLibrary,
  testSamlValidationDisabledReportsOneFindingPerFile,
  testSamlValidationDisabledSkipsSafeSettings,
  testSamlValidationDisabledSkipsTestsAndCanBeDisabled,
  testSamlValidationDisabledWarnsForOtherChecks
} from "./unit/saml-validation-disabled.test.js";
import {
  testPolymorphicDeserializationReadsEachLibrary,
  testPolymorphicDeserializationReportsOneFindingPerFile,
  testPolymorphicDeserializationSkipsSafeSettings,
  testPolymorphicDeserializationSkipsTestsAndCanBeDisabled
} from "./unit/polymorphic-deserialization.test.js";
import {
  testCiScriptInjectionCanBeDisabled,
  testCiScriptInjectionReadsEachSystem,
  testCiScriptInjectionReportsOneFindingPerFile,
  testCiScriptInjectionSkipsSafeUses
} from "./unit/ci-script-injection.test.js";
import {
  testIamPrivilegeEscalationReadsEachFormat,
  testIamPrivilegeEscalationReportsOneFindingPerFile,
  testIamPrivilegeEscalationSkipsLimitedStatements,
  testIamPrivilegeEscalationSkipsTestsAndCanBeDisabled
} from "./unit/iam-privilege-escalation.test.js";
import {
  testSessionIdInUrlReadsEachPlatform,
  testSessionIdInUrlReportsOneFindingPerFile,
  testSessionIdInUrlSkipsCookieSessions,
  testSessionIdInUrlSkipsTestsAndCanBeDisabled
} from "./unit/session-id-in-url.test.js";
import {
  testLlmCodeExecutionReadsEachFramework,
  testLlmCodeExecutionReportsOneFindingPerFile,
  testLlmCodeExecutionSkipsSandboxedAgents,
  testLlmCodeExecutionSkipsTestsAndCanBeDisabled
} from "./unit/llm-code-execution.test.js";
import {
  testUntrustedModelCodeReadsEachLoader,
  testUntrustedModelCodeReportsOneFindingPerFile,
  testUntrustedModelCodeSkipsSafeLoading,
  testUntrustedModelCodeSkipsTestsAndCanBeDisabled
} from "./unit/untrusted-model-code.test.js";
import {
  testKubernetesSecretValuesFindsValuesBeforeRedaction,
  testKubernetesSecretValuesReadsEachForm,
  testKubernetesSecretValuesReportsOneFindingPerFile,
  testKubernetesSecretValuesSkipsPlaceholdersAndEncryptedSecrets,
  testKubernetesSecretValuesSkipsTestsAndCanBeDisabled
} from "./unit/kubernetes-secret-values.test.js";
import {
  testDeploymentEnvSecretFindsValuesBeforeRedaction,
  testDeploymentEnvSecretReadsEachFormat,
  testDeploymentEnvSecretReportsOneFindingPerFile,
  testDeploymentEnvSecretSkipsReferencesAndPlaceholders,
  testDeploymentEnvSecretSkipsTestsAndCanBeDisabled
} from "./unit/deployment-env-secret.test.js";
import {
  testIacHardcodedPasswordFindsValuesBeforeRedaction,
  testIacHardcodedPasswordReadsEachFormat,
  testIacHardcodedPasswordReportsOneFindingPerFile,
  testIacHardcodedPasswordSkipsReferencesAndPlaceholders,
  testIacHardcodedPasswordSkipsTestsAndCanBeDisabled
} from "./unit/iac-hardcoded-password.test.js";
import {
  testAppConfigSecretFindsValuesBeforeRedaction,
  testAppConfigSecretReadsEachFramework,
  testAppConfigSecretReportsOneFindingPerFile,
  testAppConfigSecretSkipsReferencesAndPlaceholders,
  testAppConfigSecretSkipsTestsAndCanBeDisabled
} from "./unit/app-config-secret.test.js";
import {
  testCiConfigSecretFindsValuesBeforeRedaction,
  testCiConfigSecretReadsEachPipeline,
  testCiConfigSecretReportsOneFindingPerFile,
  testCiConfigSecretSkipsSecretReferencesAndServices,
  testCiConfigSecretSkipsExamplesAndCanBeDisabled
} from "./unit/ci-config-secret.test.js";
import {
  testWorkflowCredentialExposureReadsEachExposure,
  testWorkflowCredentialExposureReportsOneFindingPerFile,
  testWorkflowCredentialExposureSkipsSafeWorkflows,
  testWorkflowCredentialExposureCanBeDisabled
} from "./unit/workflow-credential-exposure.test.js";
import {
  testAndroidExportedComponentReadsEachKind,
  testAndroidExportedComponentReportsOneFindingPerFile,
  testAndroidExportedComponentSkipsProtectedComponents,
  testAndroidExportedComponentSkipsTestsAndCanBeDisabled
} from "./unit/android-exported-component.test.js";
import {
  testMobileDataProtectionReadsEachPlatform,
  testMobileDataProtectionReportsOneFindingPerFile,
  testMobileDataProtectionSkipsProtectedData,
  testMobileDataProtectionSkipsTestsAndCanBeDisabled
} from "./unit/mobile-data-protection.test.js";
import {
  testMcpServerConfigFindsTokensBeforeRedaction,
  testMcpServerConfigReadsEachRisk,
  testMcpServerConfigReportsOneFindingPerFile,
  testMcpServerConfigSkipsSafeConfigs,
  testMcpServerConfigSkipsExamplesAndCanBeDisabled
} from "./unit/mcp-server-config.test.js";
import {
  testAgentAutoApproveReadsEachAgent,
  testAgentAutoApproveReportsOneFindingPerFile,
  testAgentAutoApproveSkipsNarrowPermissions,
  testAgentAutoApproveSkipsExamplesAndCanBeDisabled
} from "./unit/agent-auto-approve.test.js";
import {
  testPackageInstallScriptReadsEachHook,
  testPackageInstallScriptReportsOneFindingPerFile,
  testPackageInstallScriptSkipsUsualAndPrivatePackages,
  testPackageInstallScriptSkipsTestsAndCanBeDisabled
} from "./unit/package-install-script.test.js";
import {
  testCiOidcTrustReadsEachFormat,
  testCiOidcTrustReportsOneFindingPerFile,
  testCiOidcTrustSkipsNamedOwnersAndOtherIssuers,
  testCiOidcTrustSkipsTestsAndCanBeDisabled
} from "./unit/ci-oidc-trust.test.js";
import {
  testConfigMapSecretFindsValuesBeforeRedaction,
  testConfigMapSecretReadsEachForm,
  testConfigMapSecretReportsOneFindingPerFile,
  testConfigMapSecretSkipsReferencesAndPlaceholders,
  testConfigMapSecretSkipsTestsAndCanBeDisabled
} from "./unit/configmap-secret.test.js";
import {
  testPublicSnapshotReadsEachForm,
  testPublicSnapshotReportsOneFindingPerFile,
  testPublicSnapshotSkipsAccountsAndRemovals,
  testPublicSnapshotSkipsTestsAndCanBeDisabled
} from "./unit/public-snapshot.test.js";
import {
  testKubernetesControlPlaneReadsEachSetting,
  testKubernetesControlPlaneReportsOneFindingPerFile,
  testKubernetesControlPlaneSkipsSafeSettingsAndChecks,
  testKubernetesControlPlaneSkipsTestsAndCanBeDisabled
} from "./unit/kubernetes-control-plane.test.js";
import {
  testPublicLoadBalancerReadsEachForm,
  testPublicLoadBalancerReportsOneFindingPerFile,
  testPublicLoadBalancerSkipsPrivateAndWebServices,
  testPublicLoadBalancerSkipsTestsAndCanBeDisabled
} from "./unit/public-load-balancer.test.js";
import {
  testComposePublishedPortReadsEachForm,
  testComposePublishedPortReportsOneFindingPerFile,
  testComposePublishedPortSkipsPrivateBindingsAndDevelopment,
  testComposePublishedPortSkipsTestsAndCanBeDisabled
} from "./unit/compose-published-port.test.js";
import {
  testJwtSignatureBypassReadsEachLibrary,
  testJwtSignatureBypassReportsOneFindingPerFile,
  testJwtSignatureBypassSkipsTestsAndCanBeDisabled,
  testJwtSignatureBypassSkipsVerifiedAndExplainedUses
} from "./unit/jwt-signature-bypass.test.js";
import {
  testSelfHostedPrRunnerReadsEachForm,
  testSelfHostedPrRunnerReportsOneFindingPerFile,
  testSelfHostedPrRunnerSkipsExamplesAndCanBeDisabled,
  testSelfHostedPrRunnerSkipsGuardedAndHostedJobs
} from "./unit/self-hosted-pr-runner.test.js";
import {
  testWorkflowArtifactPoisoningReadsEachDownload,
  testWorkflowArtifactPoisoningReportsOneFindingPerFile,
  testWorkflowArtifactPoisoningSkipsExamplesAndCanBeDisabled,
  testWorkflowArtifactPoisoningSkipsSeparateDirectoriesAndTrustedRuns
} from "./unit/workflow-artifact-poisoning.test.js";
import {
  testPrivilegedPrCheckoutReadsEachCommand,
  testPrivilegedPrCheckoutReportsOneFindingPerFile,
  testPrivilegedPrCheckoutSkipsExamplesAndCanBeDisabled,
  testPrivilegedPrCheckoutSkipsMaintainerJobsAndPullRequestTriggers
} from "./unit/privileged-pr-checkout.test.js";
import {
  testAiServiceExposureReadsEachService,
  testAiServiceExposureReportsOneFindingPerFile,
  testAiServiceExposureSkipsContainersAndAuthenticatedServices,
  testAiServiceExposureSkipsTestsAndCanBeDisabled
} from "./unit/ai-service-exposure.test.js";
import {
  testUnpinnedRemoteSourceReadsEachSource,
  testUnpinnedRemoteSourceReportsOneFindingPerFile,
  testUnpinnedRemoteSourceSkipsPinnedAndLocalSources,
  testUnpinnedRemoteSourceSkipsTestsAndCanBeDisabled
} from "./unit/unpinned-remote-source.test.js";
import {
  testTerraformSensitiveValueReadsEachForm,
  testTerraformSensitiveValueReportsOneFindingPerFile,
  testTerraformSensitiveValueSkipsMarkedAndNonSecretValues,
  testTerraformSensitiveValueSkipsTestsAndCanBeDisabled
} from "./unit/terraform-sensitive-value.test.js";
import {
  testReleaseCachePoisoningReadsEachCache,
  testReleaseCachePoisoningReportsOneFindingPerFile,
  testReleaseCachePoisoningSkipsChecksAndUncachedReleases,
  testReleaseCachePoisoningSkipsExamplesAndCanBeDisabled
} from "./unit/release-cache-poisoning.test.js";
import {
  testProductionSourceMapReadsEachTool,
  testProductionSourceMapReportsOneFindingPerFile,
  testProductionSourceMapSkipsHiddenDevelopmentAndLibraryMaps,
  testProductionSourceMapSkipsTestsAndCanBeDisabled
} from "./unit/production-source-map.test.js";
import {
  testBrowserSecretKeyReadsEachSource,
  testBrowserSecretKeyReportsOneFindingPerFile,
  testBrowserSecretKeySkipsTestsAndCanBeDisabled,
  testBrowserSecretKeySkipsUserKeysAndServerCode
} from "./unit/browser-secret-key.test.js";
import {
  testIngressSnippetAnnotationsReadsEachForm,
  testIngressSnippetAnnotationsReportsOneFindingPerFile,
  testIngressSnippetAnnotationsSkipsSafeAndTemplatedSettings,
  testIngressSnippetAnnotationsSkipsTestsAndCanBeDisabled
} from "./unit/ingress-snippet-annotations.test.js";
import {
  testSpoofableBotCheckReadsEachForm,
  testSpoofableBotCheckReportsOneFindingPerFile,
  testSpoofableBotCheckSkipsAuthorChecksAndUnprivilegedTriggers,
  testSpoofableBotCheckSkipsExamplesAndCanBeDisabled
} from "./unit/spoofable-bot-check.test.js";
import {
  testWorkflowAllSecretsReadsEachForm,
  testWorkflowAllSecretsReportsOneFindingPerFile,
  testWorkflowAllSecretsSkipsExamplesAndCanBeDisabled,
  testWorkflowAllSecretsSkipsNamedSecrets
} from "./unit/workflow-all-secrets.test.js";
import {
  testNginxConfigRiskReadsEachRisk,
  testNginxConfigRiskReportsOneFindingPerFile,
  testNginxConfigRiskSkipsSafeSettings,
  testNginxConfigRiskSkipsTestsAndCanBeDisabled
} from "./unit/nginx-config-risk.test.js";
import {
  testOpenProxyReadsEachServer,
  testOpenProxyReportsOneFindingPerFile,
  testOpenProxySkipsRestrictedProxies,
  testOpenProxySkipsTestsAndCanBeDisabled
} from "./unit/open-proxy.test.js";
import {
  testWebviewJsBridgeReadsEachSource,
  testWebviewJsBridgeReportsOneFindingPerFile,
  testWebviewJsBridgeSkipsTestsAndCanBeDisabled,
  testWebviewJsBridgeSkipsTrustedPages
} from "./unit/webview-js-bridge.test.js";
import {
  testRemoteShellNoAuthReadsEachTool,
  testRemoteShellNoAuthReportsOneFindingPerFile,
  testRemoteShellNoAuthSkipsLocalAndAuthenticatedTools,
  testRemoteShellNoAuthSkipsTestsAndCanBeDisabled
} from "./unit/remote-shell-no-auth.test.js";
import {
  testLongLivedCloudKeyReadsEachForm,
  testLongLivedCloudKeyReportsOneFindingPerFile,
  testLongLivedCloudKeySkipsReferencesAndFederation,
  testLongLivedCloudKeySkipsTestsAndCanBeDisabled
} from "./unit/long-lived-cloud-key.test.js";
import {
  testAllowAllNetworkPolicyReadsEachPolicy,
  testAllowAllNetworkPolicyReportsOneFindingPerFile,
  testAllowAllNetworkPolicySkipsScopedPolicies,
  testAllowAllNetworkPolicySkipsTestsAndCanBeDisabled
} from "./unit/allow-all-network-policy.test.js";
import {
  testCognitoGuestAccessReadsEachForm,
  testCognitoGuestAccessReportsOneFindingPerFile,
  testCognitoGuestAccessSkipsClosedPools,
  testCognitoGuestAccessSkipsTestsAndCanBeDisabled
} from "./unit/cognito-guest-access.test.js";
import {
  testGcpDefaultServiceAccountReadsEachForm,
  testGcpDefaultServiceAccountReportsOneFindingPerFile,
  testGcpDefaultServiceAccountSkipsDedicatedAccounts,
  testGcpDefaultServiceAccountSkipsTestsAndCanBeDisabled
} from "./unit/gcp-default-service-account.test.js";
import {
  testLongLivedServiceAccountTokenReadsEachForm,
  testLongLivedServiceAccountTokenReportsOneFindingPerFile,
  testLongLivedServiceAccountTokenSkipsLookupsAndShortTokens,
  testLongLivedServiceAccountTokenSkipsTestsAndCanBeDisabled
} from "./unit/long-lived-service-account-token.test.js";
import {
  testMqttAnonymousAccessReadsEachForm,
  testMqttAnonymousAccessReportsOneFindingPerFile,
  testMqttAnonymousAccessSkipsLocalAndAuthenticatedBrokers,
  testMqttAnonymousAccessSkipsTestsAndCanBeDisabled
} from "./unit/mqtt-anonymous-access.test.js";
import {
  testRemoteDebuggerExposedReadsEachDebugger,
  testRemoteDebuggerExposedReportsOneFindingPerFile,
  testRemoteDebuggerExposedSkipsLocalAndClientModes,
  testRemoteDebuggerExposedSkipsDevelopmentAndCanBeDisabled
} from "./unit/remote-debugger-exposed.test.js";
import {
  testOpenFileShareReadsEachService,
  testOpenFileShareReportsOneFindingPerFile,
  testOpenFileShareSkipsLimitedShares,
  testOpenFileShareSkipsTestsAndCanBeDisabled
} from "./unit/open-file-share.test.js";
import {
  testPrivilegedPodSecurityReadsEachForm,
  testPrivilegedPodSecurityReportsOneFindingPerFile,
  testPrivilegedPodSecuritySkipsStricterLevelsAndOtherKinds,
  testPrivilegedPodSecuritySkipsTestsAndCanBeDisabled
} from "./unit/privileged-pod-security.test.js";
import {
  testPasswordlessSudoReadsEachForm,
  testPasswordlessSudoReportsOneFindingPerFile,
  testPasswordlessSudoSkipsLimitedGrants,
  testPasswordlessSudoSkipsDevelopmentAndCanBeDisabled
} from "./unit/passwordless-sudo.test.js";
import {
  testDefaultSnmpCommunityReadsEachForm,
  testDefaultSnmpCommunityReportsOneFindingPerFile,
  testDefaultSnmpCommunitySkipsLimitedAndClientSettings,
  testDefaultSnmpCommunitySkipsTestsAndCanBeDisabled
} from "./unit/default-snmp-community.test.js";
import {
  testAssertAccessCheckReadsEachLanguage,
  testAssertAccessCheckReportsOneFindingPerFile,
  testAssertAccessCheckSkipsOtherAssertions,
  testAssertAccessCheckSkipsTestsAndCanBeDisabled
} from "./unit/assert-access-check.test.js";
import {
  testInsecureGitSourceReadsEachForm,
  testInsecureGitSourceReportsOneFindingPerFile,
  testInsecureGitSourceSkipsEncryptedAndLocalUrls,
  testInsecureGitSourceSkipsTestsAndCanBeDisabled
} from "./unit/insecure-git-source.test.js";
import {
  testLongLivedSignedUrlReadsEachSdk,
  testLongLivedSignedUrlReportsOneFindingPerFile,
  testLongLivedSignedUrlSkipsShortLinksAndOtherSettings,
  testLongLivedSignedUrlSkipsTestsAndCanBeDisabled
} from "./unit/long-lived-signed-url.test.js";
import {
  testMutablePendingIntentReadsEachForm,
  testMutablePendingIntentReportsOneFindingPerFile,
  testMutablePendingIntentSkipsExplicitAndImmutableIntents,
  testMutablePendingIntentSkipsTestsAndCanBeDisabled
} from "./unit/mutable-pending-intent.test.js";
import {
  testSupabaseMissingRlsReadsEachForm,
  testSupabaseMissingRlsReportsOneFindingPerFile,
  testSupabaseMissingRlsSkipsProtectedObjects,
  testSupabaseMissingRlsSkipsOtherProjectsAndCanBeDisabled
} from "./unit/supabase-missing-rls.test.js";
import {
  testDefaultCredentialsReadsEachForm,
  testDefaultCredentialsReportsOneFindingPerFile,
  testDefaultCredentialsSkipsRealAndReferencedPasswords,
  testDefaultCredentialsSkipsDevelopmentAndCanBeDisabled
} from "./unit/default-credentials.test.js";
import {
  testDatabaseApiNoAuthReadsEachService,
  testDatabaseApiNoAuthReportsOneFindingPerFile,
  testDatabaseApiNoAuthSkipsProtectedServices,
  testDatabaseApiNoAuthSkipsLocalStacksAndCanBeDisabled
} from "./unit/database-api-no-auth.test.js";
import {
  testOpenPackageRegistryReadsEachRegistry,
  testOpenPackageRegistryReportsOneFindingPerFile,
  testOpenPackageRegistrySkipsProtectedRegistries,
  testOpenPackageRegistrySkipsLocalStacksAndCanBeDisabled
} from "./unit/open-package-registry.test.js";
import {
  testEksWildcardTrustReadsEachForm,
  testEksWildcardTrustReportsOneFindingPerFile,
  testEksWildcardTrustSkipsNamedServiceAccounts,
  testEksWildcardTrustSkipsTestsAndCanBeDisabled
} from "./unit/eks-wildcard-trust.test.js";
import {
  testGcpWorkloadIdentityTrustReadsEachForm,
  testGcpWorkloadIdentityTrustReportsOneFindingPerFile,
  testGcpWorkloadIdentityTrustSkipsRestrictedProviders,
  testGcpWorkloadIdentityTrustSkipsTestsAndCanBeDisabled
} from "./unit/gcp-workload-identity-trust.test.js";
import {
  testWebviewFileAccessReadsEachPlatform,
  testWebviewFileAccessReportsOneFindingPerFile,
  testWebviewFileAccessSkipsSettingsLeftOff,
  testWebviewFileAccessSkipsLibrariesAndCanBeDisabled
} from "./unit/webview-file-access.test.js";
import {
  testConfigChangeReportsExtendedFiles,
  testParseExtendsReadsBothForms,
  testResolveConfigLimitsTheDepth,
  testResolveConfigRejectsInvalidMergedSettings
} from "./unit/config-extends.test.js";
import {
  testAmbiguousGroupFindsNestedRepetition,
  testRedosCanBeDisabled,
  testRedosReadsEachLanguage,
  testRedosReportsOneFindingPerFile,
  testRedosSkipsOtherCode
} from "./unit/redos.test.js";
import {
  testMassAssignmentCanBeDisabled,
  testMassAssignmentReadsEachFramework,
  testMassAssignmentReportsOneFindingPerFile,
  testMassAssignmentSkipsListedFields,
  testMassAssignmentSkipsTestsAndDocs
} from "./unit/mass-assignment.test.js";
import {
  testRenderTextColorsOnlyWhenAsked,
  testRenderTextListsFindingsBySeverity,
  testRenderTextShowsControlCharactersFromThePullRequest,
  testRenderTextShowsInfoFindingsWhenAsked,
  testRenderTextWithoutFindings
} from "./unit/render-text.test.js";
import {
  testHardcodedJwtSecretCanBeDisabled,
  testHardcodedJwtSecretReadsEachLibrary,
  testHardcodedJwtSecretReportsOneFindingPerFile,
  testHardcodedJwtSecretSeesRedactedKeys,
  testHardcodedJwtSecretSkipsKeysFromElsewhere,
  testHardcodedJwtSecretSkipsTestsAndDocs
} from "./unit/hardcoded-jwt-secret.test.js";
import {
  testXmlExternalEntitiesCanBeDisabled,
  testXmlExternalEntitiesReadsEachParser,
  testXmlExternalEntitiesReportsOneFindingPerFile,
  testXmlExternalEntitiesSkipsSafeSettings,
  testXmlExternalEntitiesSkipsTestsAndDocs
} from "./unit/xml-external-entities.test.js";
import {
  testInitFallsBackToTheMajorTag,
  testInitFilesPassTheirOwnReview,
  testInitLeavesExistingFilesUnlessForced,
  testInitPinsTheReleaseCommit,
  testStarterConfigKeepsTheDefaults
} from "./unit/cli-init.test.js";
import {
  testDefaultRules,
  testDependencyRiskRule,
  testSensitiveFilesRuleMatchesKeywordsAsWords,
  testSensitiveFilePatternsStayHighForEveryFile,
  testPatternsWithoutASlashMatchAtAnyDepth,
  testShowcaseDiffMatchesTheReadmeImage
} from "./unit/rules.test.js";
import {
  testFindAddedSecretsDetectsPgpPrivateKeys,
  testFindAddedSecretsNeedsKeyMaterialAfterAHeader,
  testFindAddedSecretsSkipsTheDocumentedAwsExample,
  testFindAddedSecretsHonorsAllowlist,
  testFindAddedSecretsIgnoresGenericTokens,
  testFindAddedSecretsNumbersLinesInTheNewFile,
  testFindAddedSecretsReadsKeysOnOneLine,
  testFindAddedSecretsSkipsGitHeaders,
  testFindAddedSecretsStaysLinearOnHostileInput,
  testSecretInDiffRuleCanBeDisabled,
  testSecretInDiffRuleReportsFixtureLeak,
  testSecretInDiffRuleScansOversizedPatches,
  testSecretInDiffRuleScansUnpreparedFiles,
  testSecretInDiffRuleSkipsSampleKeys,
  testSecretInDiffRuleSummarizesManyLines
} from "./unit/secret-in-diff.test.js";
import {
  testSkippedTestsRuleCanBeDisabled,
  testSkippedTestsRuleCoversOtherLanguagesByDefault,
  testSkippedTestsRuleIgnoresLookalikes,
  testSkippedTestsRuleIgnoresRemovedLinesAndNonTestFiles,
  testSkippedTestsRuleReportsFocusAndSkipWithLines
} from "./unit/skipped-tests.test.js";

type Test = () => void | Promise<void>;

const tests: Array<[string, Test]> = [
  ["parseUnifiedDiff parses changed files", testParseUnifiedDiff],
  ["default rules flag sensitive files and missing tests", testDefaultRules],
  ["dependency risk rule flags manifest and lockfile changes", testDependencyRiskRule],
  ["showcase diff gets the review shown in the README image", testShowcaseDiffMatchesTheReadmeImage],
  ["init pins the commit of the release", testInitPinsTheReleaseCommit],
  ["init falls back to v0 without a release commit", testInitFallsBackToTheMajorTag],
  ["init leaves existing files unless forced", testInitLeavesExistingFilesUnlessForced],
  ["init writes a workflow that passes its own review", testInitFilesPassTheirOwnReview],
  ["init's starter config keeps the defaults", testStarterConfigKeepsTheDefaults],
  ["sensitive files rule matches keywords as whole words", testSensitiveFilesRuleMatchesKeywordsAsWords],
  ["sensitive-files patterns stay high for every file", testSensitiveFilePatternsStayHighForEveryFile],
  ["redactSecrets masks token-like values", testRedactSecrets],
  ["redactSecrets keeps every line, so findings keep their line numbers", testRedactSecretsKeepsEveryLine],
  ["findAddedSecrets numbers lines in the new file", testFindAddedSecretsNumbersLinesInTheNewFile],
  ["findAddedSecrets skips git headers", testFindAddedSecretsSkipsGitHeaders],
  ["findAddedSecrets honors the redaction allowlist", testFindAddedSecretsHonorsAllowlist],
  ["findAddedSecrets ignores generic long tokens", testFindAddedSecretsIgnoresGenericTokens],
  ["secret-in-diff rule reports the fixture leak on its line", testSecretInDiffRuleReportsFixtureLeak],
  ["secret-in-diff rule summarizes many lines", testSecretInDiffRuleSummarizesManyLines],
  ["secret-in-diff rule can be disabled", testSecretInDiffRuleCanBeDisabled],
  ["findAddedSecrets detects PGP private keys", testFindAddedSecretsDetectsPgpPrivateKeys],
  ["findAddedSecrets needs key material after a private key header", testFindAddedSecretsNeedsKeyMaterialAfterAHeader],
  ["findAddedSecrets reads a whole key on one line", testFindAddedSecretsReadsKeysOnOneLine],
  ["findAddedSecrets skips the documented AWS example key", testFindAddedSecretsSkipsTheDocumentedAwsExample],
  ["secret-in-diff rule scans patches over the size limit", testSecretInDiffRuleScansOversizedPatches],
  ["secret-in-diff rule scans files that were not prepared", testSecretInDiffRuleScansUnpreparedFiles],
  ["secret-in-diff rule skips throwaway keys in tests, examples, and docs", testSecretInDiffRuleSkipsSampleKeys],
  ["findAddedSecrets stays linear on hostile input", testFindAddedSecretsStaysLinearOnHostileInput],
  ["skipped-tests rule reports focused and skipped tests with lines", testSkippedTestsRuleReportsFocusAndSkipWithLines],
  ["skipped-tests rule ignores removed lines and non-test files", testSkippedTestsRuleIgnoresRemovedLinesAndNonTestFiles],
  ["skipped-tests rule ignores lookalike calls", testSkippedTestsRuleIgnoresLookalikes],
  ["skipped-tests rule covers Python, Go, and Rust with the default config", testSkippedTestsRuleCoversOtherLanguagesByDefault],
  ["skipped-tests rule can be disabled", testSkippedTestsRuleCanBeDisabled],
  ["blanket-suppression rule reports blanket suppressions in each language", testBlanketSuppressionRuleReportsEachLanguage],
  ["blanket-suppression rule ignores targeted suppressions", testBlanketSuppressionRuleIgnoresTargetedSuppressions],
  ["blanket-suppression rule ignores removed lines", testBlanketSuppressionRuleIgnoresRemovedLines],
  ["blanket-suppression rule skips Python markers that can only cover one check", testBlanketSuppressionRuleSkipsPythonMarkersWithOneUse],
  ["blanket-suppression rule can be disabled", testBlanketSuppressionRuleCanBeDisabled],
  ["blanket-suppression rule checks markers in their own language", testBlanketSuppressionRuleChecksMarkersInTheirLanguage],
  ["risky-api rule covers Ruby, Java, and PHP", testRiskyApiRuleCoversRubyJavaAndPhp],
  ["risky-api rule ignores Ruby, Java, and PHP lookalikes", testRiskyApiRuleIgnoresRubyJavaAndPhpLookalikes],
  ["blanket-suppression rule covers Ruby, Java, and PHP", testBlanketSuppressionRuleCoversRubyJavaAndPhp],
  ["blanket-suppression rule ignores targeted Ruby, Java, and PHP suppressions", testBlanketSuppressionRuleIgnoresTargetedRubyJavaAndPhp],
  ["skipped-tests rule covers Ruby, Java, and PHP", testSkippedTestsRuleCoversRubyJavaAndPhp],
  ["skipped-tests rule keeps markers in their own language", testSkippedTestsRuleKeepsMarkersInTheirLanguage],
  ["line rules cover C#", testLineRulesCoverCSharp],
  ["line rules cover Swift", testLineRulesCoverSwift],
  ["line rules ignore C# and Swift lookalikes", testLineRulesIgnoreCSharpAndSwiftLookalikes],
  ["hidden-unicode rule reports bidirectional controls as high", testHiddenUnicodeRuleReportsBidiControlsAsHigh],
  ["hidden-unicode rule reports invisible characters as warnings", testHiddenUnicodeRuleReportsInvisibleCharactersAsWarning],
  ["hidden-unicode rule ignores legitimate characters", testHiddenUnicodeRuleIgnoresLegitimateCharacters],
  ["hidden-unicode rule reports a byte order mark inside a file", testHiddenUnicodeRuleReportsByteOrderMarkInsideAFile],
  ["hidden-unicode rule checks paths and renders them safely", testHiddenUnicodeRuleChecksPathsAndRendersThemSafely],
  ["hidden-unicode rule ignores removed lines and can be disabled", testHiddenUnicodeRuleIgnoresRemovedLinesAndCanBeDisabled],
  ["prompt injection in a diff does not change the review", testPromptInjectionFixtureDoesNotChangeTheReview],
  ["parse unified diff decodes quoted paths", testParseUnifiedDiffDecodesQuotedPaths],
  ["parse unified diff handles prefix settings", testParseUnifiedDiffHandlesPrefixSettings],
  ["parse unified diff rejects unrecognized headers", testParseUnifiedDiffRejectsUnrecognizedHeaders],
  ["hidden unicode rule scans oversized patches", testHiddenUnicodeRuleScansOversizedPatches],
  ["hidden unicode rule reports invisible identifiers", testHiddenUnicodeRuleReportsInvisibleIdentifiers],
  ["blanket suppression rule reports phpcs ignore file", testBlanketSuppressionRuleReportsPhpcsIgnoreFile],
  ["risky api rule reads ruby eval and shell forms", testRiskyApiRuleReadsRubyEvalAndShellForms],
  ["skipped tests rule tells pest from laravel", testSkippedTestsRuleTellsPestFromLaravel],
  ["skipped tests rule reads combined c sharp attributes", testSkippedTestsRuleReadsCombinedCSharpAttributes],
  ["ignorePaths keeps ignored files out of the noise rules", testIgnorePathsSkipsNoiseRules],
  ["ignorePaths never hides security findings", testIgnorePathsNeverHidesSecurityFindings],
  ["ignorePaths defaults to reviewing every file", testIgnorePathsDefaultsToReviewingEverything],
  ["severity overrides change findings and the risk level", testSeverityOverridesChangeFindingsAndRisk],
  ["a severity override of off removes a rule's findings", testSeverityOverrideOffRemovesARule],
  ["severity overrides reject unknown rules and severities", testSeverityOverridesRejectUnknownRules],
  ["large diff off also skips the size check", testLargeDiffOffAlsoSkipsTheSizeCheck],
  ["ignore paths match dotfiles and renames", testIgnorePathsMatchDotfilesAndRenames],
  ["rule id list matches the registered rules", testRuleIdListMatchesTheRegisteredRules],
  ["render markdown caps the comment length", testRenderMarkdownCapsTheCommentLength],
  ["incomplete-review rule reports files GitHub did not return", testIncompleteReviewRuleReportsMissingFiles],
  ["incomplete-review rule is quiet when every file arrived", testIncompleteReviewRuleIsQuietWhenEveryFileArrived],
  ["incomplete-review rule ignores a stale count below GitHub's limit", testIncompleteReviewRuleIgnoresAStaleCountBelowGitHubsLimit],
  ["workflow risk rule reports script injection as high", testWorkflowRiskRuleReportsScriptInjectionAsHigh],
  ["workflow risk rule reports risky triggers and permissions", testWorkflowRiskRuleReportsRiskyTriggersAndPermissions],
  ["workflow risk rule ignores safe patterns", testWorkflowRiskRuleIgnoresSafePatterns],
  ["workflow risk rule checks composite actions and can be disabled", testWorkflowRiskRuleChecksCompositeActionsAndCanBeDisabled],
  ["workflow risk rule treats every mapping value as data", testWorkflowRiskRuleTreatsEveryMappingValueAsData],
  ["workflow risk rule reads script blocks", testWorkflowRiskRuleReadsScriptBlocks],
  ["workflow risk rule reads script blocks that start before the hunk", testWorkflowRiskRuleReadsScriptBlocksThatStartBeforeTheHunk],
  ["workflow risk rule sees through brackets format and to json", testWorkflowRiskRuleSeesThroughBracketsFormatAndToJson],
  ["workflow risk rule ignores ignore paths", testWorkflowRiskRuleIgnoresIgnorePaths],
  ["workflow risk rule reports triggers only", testWorkflowRiskRuleReportsTriggersOnly],
  ["destructive-migration rule reports each framework", testDestructiveMigrationRuleReportsEachFramework],
  ["destructive-migration rule ignores rollback sections", testDestructiveMigrationRuleIgnoresRollbackSections],
  ["destructive-migration rule uses the hunk header for context", testDestructiveMigrationRuleUsesTheHunkHeaderForContext],
  ["destructive-migration rule ignores safe changes and other files", testDestructiveMigrationRuleIgnoresSafeChangesAndOtherFiles],
  ["destructive-migration rule can be disabled", testDestructiveMigrationRuleCanBeDisabled],
  ["destructive-migration rule reads MySQL drops and code after a rollback", testDestructiveMigrationRuleReadsMySqlDropsAndCodeAfterARollback],
  ["destructive-migration rule skips SQL comments", testDestructiveMigrationRuleSkipsSqlComments],
  ["credential-file rule reports files that hold credentials", testCredentialFileRuleReportsFilesThatHoldCredentials],
  ["credential-file rule reports secrets in environment files", testCredentialFileRuleReportsSecretsInEnvironmentFiles],
  ["credential-file rule reports package manager tokens", testCredentialFileRuleReportsPackageManagerTokens],
  ["credential-file rule ignores examples, tests, and public files", testCredentialFileRuleIgnoresExamplesTestsAndPublicFiles],
  ["credential-file rule skips deletions and sees ignored paths", testCredentialFileRuleSkipsDeletionsAndSeesIgnoredPaths],
  ["credential-file rule reads values before redaction", testCredentialFileRuleReadsValuesBeforeRedaction],
  ["credential-file rule can be disabled", testCredentialFileRuleCanBeDisabled],
  ["lockfile-source rule reports each ecosystem", testLockfileSourceRuleReportsEachEcosystem],
  ["lockfile-source rule reads every supported file", testLockfileSourceRuleReadsEverySupportedFile],
  ["lockfile-source rule allows registries and local packages", testLockfileSourceRuleAllowsRegistriesAndLocalPackages],
  ["lockfile-source rule tells Gemfile Git sections apart", testLockfileSourceRuleTellsGemfileGitSectionsApart],
  ["lockfile-source rule uses allowed sources", testLockfileSourceRuleUsesAllowedSources],
  ["lockfile-source rule reads patches before the size limit and redaction", testLockfileSourceRuleReadsPatchesBeforeTheSizeLimitAndRedaction],
  ["lockfile-source rule can be disabled", testLockfileSourceRuleCanBeDisabled],
  ["lockfile-source rule sees ignored lockfiles", testLockfileSourceRuleSeesIgnoredLockfiles],
  ["lockfile-source rule reads older and newer formats", testLockfileSourceRuleReadsOlderAndNewerFormats],
  ["lockfile-source rule reads pyproject sources", testLockfileSourceRuleReadsPyprojectSources],
  ["patterns without a slash match at any depth", testPatternsWithoutASlashMatchAtAnyDepth],
  ["remote-script rule reports downloaded scripts that run", testRemoteScriptRuleReportsDownloadedScriptsThatRun],
  ["remote-script rule ignores downloads that do not run", testRemoteScriptRuleIgnoresDownloadsThatDoNotRun],
  ["remote-script rule can be disabled", testRemoteScriptRuleCanBeDisabled],
  ["remote-script rule joins continued lines", testRemoteScriptRuleJoinsContinuedLines],
  ["unpinned-action rule reports tags, branches, and images", testUnpinnedActionRuleReportsTagsBranchesAndImages],
  ["unpinned-action rule skips comments, other files, and allowed owners", testUnpinnedActionRuleSkipsCommentsOtherFilesAndAllowedOwners],
  ["unpinned-action rule sees ignored files and can be disabled", testUnpinnedActionRuleSeesIgnoredFilesAndCanBeDisabled],
  ["privileged-container rule reports host access", testPrivilegedContainerRuleReportsHostAccess],
  ["privileged-container rule ignores hardened and unrelated settings", testPrivilegedContainerRuleIgnoresHardenedAndUnrelatedSettings],
  ["privileged-container rule can be disabled", testPrivilegedContainerRuleCanBeDisabled],
  ["public-exposure rule reports open ports and public storage", testPublicExposureRuleReportsOpenPortsAndPublicStorage],
  ["public-exposure rule allows public web and private ranges", testPublicExposureRuleAllowsPublicWebAndPrivateRanges],
  ["public-exposure rule can be disabled", testPublicExposureRuleCanBeDisabled],
  ["disabled-security-check rule reports each language", testDisabledSecurityCheckRuleReportsEachLanguage],
  ["disabled-security-check rule ignores safe code, docs, and tests", testDisabledSecurityCheckRuleIgnoresSafeCodeDocsAndTests],
  ["disabled-security-check rule can be disabled", testDisabledSecurityCheckRuleCanBeDisabled],
  ["sql-injection rule reports SQL built from values", testSqlInjectionRuleReportsSqlBuiltFromValues],
  ["sql-injection rule ignores parameterized queries", testSqlInjectionRuleIgnoresParameterizedQueries],
  ["sql-injection rule can be disabled", testSqlInjectionRuleCanBeDisabled],
  ["inline suppression moves acknowledged findings out", testInlineSuppressionMovesAcknowledgedFindingsOut],
  ["inline suppression needs every line, a rule, and a reason", testInlineSuppressionNeedsEveryLineARuleAndAReason],
  ["inline suppression cannot hide security rules", testInlineSuppressionCannotHideSecurityRules],
  ["inline suppression is listed in the comment", testInlineSuppressionIsListedInTheComment],
  ["inline suppression shares the comment size limit", testInlineSuppressionSharesTheCommentSizeLimit],
  ["render JSON keeps every field", testRenderJsonKeepsEveryField],
  ["render SARIF maps findings for code scanning", testRenderSarifMapsFindingsForCodeScanning],
  ["render SARIF ranks security rules and lists every line", testRenderSarifRanksSecurityRulesAndListsEveryLine],
  ["every rule has an area", testEveryRuleHasAnArea],
  ["render markdown groups findings by area", testRenderMarkdownGroupsFindingsByArea],
  ["render markdown lists one area without groups", testRenderMarkdownListsOneAreaWithoutGroups],
  ["render markdown counts findings left out of groups", testRenderMarkdownCountsFindingsLeftOutOfGroups],
  ["review state round-trips and ignores line numbers", testReviewStateRoundTripsAndIgnoresLineNumbers],
  ["review state keeps file names out", testReviewStateKeepsFileNamesOut],
  ["review state rejects anything malformed", testReviewStateRejectsAnythingMalformed],
  ["review state gives up past its limit", testReviewStateGivesUpPastItsLimit],
  ["render markdown marks new findings", testRenderMarkdownMarksNewFindings],
  ["render markdown leaves room for the review state", testRenderMarkdownLeavesRoomForTheRecord],
  ["every rule has a checklist question", testEveryRuleHasAChecklistQuestion],
  ["checklist asks about the findings", testChecklistAsksAboutTheFindings],
  ["checklist falls back to general questions", testChecklistFallsBackToGeneralQuestions],
  ["checklist adds the repository's questions", testChecklistAddsTheRepositoryQuestions],
  ["checklist shares the comment size limit", testChecklistSharesTheCommentSizeLimit],
  ["code owners follow GitHub's patterns", testCodeOwnersFollowGitHubPatterns],
  ["code owners skip lines GitHub cannot read", testCodeOwnersSkipLinesGitHubCannotRead],
  ["render markdown names owners without mentioning them", testRenderMarkdownNamesOwnersWithoutMentioningThem],
  ["gitattributes follow git's rules", testGitAttributesFollowGitRules],
  ["Linguist's vendored paths are vendored without an attribute", testGitAttributesTreatLinguistsVendoredPathsAsVendored],
  ["generated files are left out of noise rules only", testGeneratedFilesAreLeftOutOfNoiseRulesOnly],
  ["review control change reports code owners", testReviewControlChangeReportsCodeOwners],
  ["review control change reports generated markers", testReviewControlChangeReportsGeneratedMarkers],
  ["review control change cannot be hidden", testReviewControlChangeCannotBeHidden],
  ["lookalike dependency rule reports typosquats", testLookalikeDependencyRuleReportsTyposquats],
  ["lookalike dependency rule skips known and unrelated names", testLookalikeDependencyRuleSkipsKnownAndUnrelatedNames],
  ["names one edit apart", testOneEditApart],
  ["dependency changes across manifests", testDependencyChangesAcrossManifests],
  ["dependency changes are listed in the review", testDependencyChangesAreListedInTheReview],
  ["dependency changes share the comment size limit", testDependencyChangesShareTheCommentSizeLimit],
  ["risky dependency version reports older and open versions", testRiskyDependencyVersionReportsOlderAndOpenVersions],
  ["risky dependency version leaves bounded changes alone", testRiskyDependencyVersionLeavesBoundedChangesAlone],
  ["stale lockfile reports manifests without their lockfile", testStaleLockfileReportsManifestsWithoutTheirLockfile],
  ["stale lockfile accepts updated or missing lockfiles", testStaleLockfileAcceptsUpdatedOrMissingLockfiles],
  ["findLockfiles lists only the directories it needs", testFindLockfilesListsOnlyTheDirectoriesItNeeds],
  ["Go modules are read from go.mod", testGoModulesAreReadFromGoMod],
  ["Go modules go through the dependency rules", testGoModulesGoThroughTheDependencyRules],
  ["Composer and NuGet manifests are read", testComposerAndNuGetManifestsAreRead],
  ["Composer and NuGet go through the dependency rules", testComposerAndNuGetGoThroughTheDependencyRules],
  ["Maven dependencies are read across lines", testMavenDependenciesAreReadAcrossLines],
  ["Gradle dependencies are read", testGradleDependenciesAreRead],
  ["Maven and Gradle go through the dependency rules", testMavenAndGradleGoThroughTheDependencyRules],
  ["workflow-risk reports write permissions for every job", testWorkflowRiskReportsTopLevelWritePermissions],
  ["workflow-risk reports new workflows that set no permissions", testWorkflowRiskReportsNewWorkflowsWithoutPermissions],
  ["minified bundles are not read as weak cryptography", testMinifiedBundlesAreNotReadAsWeakCrypto],
  ["Python names are not read as Rails input", testPythonNamesAreNotReadAsRailsInput],
  ["reading the umask is not reported", testReadingTheUmaskIsNotReported],
  ["example projects are not production settings", testExampleProjectsAreNotProductionSettings],
  ["publishConfig is not a dependency", testPublishConfigIsNotADependency],
  ["package.json metadata such as repository.url is not a dependency", testPackageMetadataIsNotADependency],
  ["popular packages named like others are not lookalikes", testPopularPackagesNamedLikeOthersAreNotLookalikes],
  ["translation catalogs may use direction marks", testTranslationCatalogsMayUseDirectionMarks],
  ["migration operations count only as calls", testMigrationOperationsCountOnlyAsCalls],
  ["ActiveRecord log names are not SQL", testActiveRecordLogNamesAreNotSql],
  ["imports do not turn off checks", testImportsDoNotTurnOffChecks],
  ["files in test directories are tests", testTestDirectoriesAreTests],
  ["migration framework code is not a migration", testMigrationFrameworkCodeIsNotAMigration],
  ["quoted identifiers are not SQL injection", testQuotedIdentifiersAreNotSqlInjection],
  ["SQL from constants and escaped names is not reported", testSqlFromConstantsAndEscapedNamesIsNotReported],
  ["Ruby commands with argument lists run no shell", testRubyCommandsWithArgumentListsRunNoShell],
  ["defining a switch does not turn a check off", testDefiningASwitchDoesNotTurnAChecksOff],
  ["RSA transformations are not ECB", testRsaTransformationsAreNotEcb],
  ["only cookies are insecure cookies", testOnlyCookiesAreInsecureCookies],
  ["example apps may run in debug mode", testExampleAppsMayRunInDebugMode],
  ["another major version is not a lookalike", testAnotherMajorVersionIsNotALookalike],
  ["untrusted-input reports each kind", testUntrustedInputReportsEachKind],
  ["untrusted-input reads other frameworks", testUntrustedInputReadsOtherFrameworks],
  ["untrusted-input skips fixed targets and guarded values", testUntrustedInputSkipsFixedTargetsAndGuards],
  ["weak-crypto reports each kind", testWeakCryptoReportsEachKind],
  ["weak-crypto reads other languages", testWeakCryptoReadsOtherLanguages],
  ["weak-crypto skips safe uses", testWeakCryptoSkipsSafeUses],
  ["xml-external-entities reports one finding per file", testXmlExternalEntitiesReportsOneFindingPerFile],
  ["xml-external-entities reads each parser", testXmlExternalEntitiesReadsEachParser],
  ["xml-external-entities skips safe settings", testXmlExternalEntitiesSkipsSafeSettings],
  ["xml-external-entities skips tests and docs", testXmlExternalEntitiesSkipsTestsAndDocs],
  ["xml-external-entities can be disabled", testXmlExternalEntitiesCanBeDisabled],
  ["mass-assignment reports one finding per file", testMassAssignmentReportsOneFindingPerFile],
  ["mass-assignment reads each framework", testMassAssignmentReadsEachFramework],
  ["mass-assignment skips listed fields", testMassAssignmentSkipsListedFields],
  ["mass-assignment skips tests and docs", testMassAssignmentSkipsTestsAndDocs],
  ["mass-assignment can be disabled", testMassAssignmentCanBeDisabled],
  ["ambiguousGroup finds nested repetition", testAmbiguousGroupFindsNestedRepetition],
  ["redos reports one finding per file", testRedosReportsOneFindingPerFile],
  ["redos reads each language", testRedosReadsEachLanguage],
  ["redos skips other code", testRedosSkipsOtherCode],
  ["redos can be disabled", testRedosCanBeDisabled],
  ["hardcoded-jwt-secret reports one finding per file", testHardcodedJwtSecretReportsOneFindingPerFile],
  ["hardcoded-jwt-secret reads each library", testHardcodedJwtSecretReadsEachLibrary],
  ["hardcoded-jwt-secret skips keys from elsewhere", testHardcodedJwtSecretSkipsKeysFromElsewhere],
  ["hardcoded-jwt-secret sees keys that redaction hid", testHardcodedJwtSecretSeesRedactedKeys],
  ["hardcoded-jwt-secret skips tests and docs", testHardcodedJwtSecretSkipsTestsAndDocs],
  ["hardcoded-jwt-secret can be disabled", testHardcodedJwtSecretCanBeDisabled],
  ["secret-logging reports one finding per file", testSecretLoggingReportsOneFindingPerFile],
  ["secret-logging reads each language", testSecretLoggingReadsEachLanguage],
  ["secret-logging skips descriptions of secrets", testSecretLoggingSkipsDescriptionsOfSecrets],
  ["secret-logging skips tests, docs, and other files", testSecretLoggingSkipsTestsDocsAndOtherFiles],
  ["secret-logging can be disabled", testSecretLoggingCanBeDisabled],
  ["secret-logging sees lines that redaction rewrites", testSecretLoggingSeesLinesRedactionRewrites],
  ["url-credentials reports one finding per file", testUrlCredentialsReportsOneFindingPerFile],
  ["url-credentials reads each kind of file", testUrlCredentialsReadsEachKindOfFile],
  ["url-credentials skips examples and references", testUrlCredentialsSkipsExamplesAndReferences],
  ["url-credentials skips tests, docs, and credential files", testUrlCredentialsSkipsTestsDocsAndCredentialFiles],
  ["url-credentials can be disabled", testUrlCredentialsCanBeDisabled],
  ["url-credentials redacts the password", testUrlCredentialsRedactsThePassword],
  ["unescaped-html reports one finding per file", testUnescapedHtmlReportsOneFindingPerFile],
  ["unescaped-html reads each template engine", testUnescapedHtmlReadsEachTemplateEngine],
  ["unescaped-html skips text and escaped values", testUnescapedHtmlSkipsTextAndEscapedValues],
  ["unescaped-html skips tests, docs, and other files", testUnescapedHtmlSkipsTestsDocsAndOtherFiles],
  ["unescaped-html can be disabled", testUnescapedHtmlCanBeDisabled],
  ["timing-unsafe-comparison reports one finding per file", testTimingUnsafeComparisonReportsOneFindingPerFile],
  ["timing-unsafe-comparison reads each language", testTimingUnsafeComparisonReadsEachLanguage],
  ["timing-unsafe-comparison skips other comparisons", testTimingUnsafeComparisonSkipsOtherComparisons],
  ["timing-unsafe-comparison skips tests and language tooling", testTimingUnsafeComparisonSkipsTestsAndLanguageTooling],
  ["timing-unsafe-comparison can be disabled", testTimingUnsafeComparisonCanBeDisabled],
  ["timing-unsafe-comparison sees lines that redaction rewrites", testTimingUnsafeComparisonSeesLinesRedactionRewrites],
  ["postmessage-origin reports one finding per file", testPostMessageOriginReportsOneFindingPerFile],
  ["postmessage-origin reads each form", testPostMessageOriginReadsEachForm],
  ["postmessage-origin skips checked and other messages", testPostMessageOriginSkipsCheckedAndOtherMessages],
  ["postmessage-origin skips tests and server files", testPostMessageOriginSkipsTestsAndServerFiles],
  ["postmessage-origin can be disabled", testPostMessageOriginCanBeDisabled],
  ["nosql-injection reports one finding per file", testNosqlInjectionReportsOneFindingPerFile],
  ["nosql-injection reads each form", testNosqlInjectionReadsEachForm],
  ["nosql-injection skips cast and text values", testNosqlInjectionSkipsCastAndTextValues],
  ["nosql-injection skips tests and other files", testNosqlInjectionSkipsTestsAndOtherFiles],
  ["nosql-injection can be disabled", testNosqlInjectionCanBeDisabled],
  ["template-injection reports one finding per file", testTemplateInjectionReportsOneFindingPerFile],
  ["template-injection reads each engine", testTemplateInjectionReadsEachEngine],
  ["template-injection skips request values passed as variables", testTemplateInjectionSkipsRequestValuesPassedAsVariables],
  ["template-injection skips tests and docs", testTemplateInjectionSkipsTestsAndDocs],
  ["template-injection can be disabled", testTemplateInjectionCanBeDisabled],
  ["prototype-pollution reports one finding per file", testPrototypePollutionReportsOneFindingPerFile],
  ["prototype-pollution reads each form", testPrototypePollutionReadsEachForm],
  ["prototype-pollution skips guarded and shallow copies", testPrototypePollutionSkipsGuardedAndShallowCopies],
  ["prototype-pollution skips tests and other files", testPrototypePollutionSkipsTestsAndOtherFiles],
  ["prototype-pollution can be disabled", testPrototypePollutionCanBeDisabled],
  ["ldap-xpath-injection reports one finding per file", testLdapXpathInjectionReportsOneFindingPerFile],
  ["ldap-xpath-injection reads each language", testLdapXpathInjectionReadsEachLanguage],
  ["ldap-xpath-injection skips escaped and bound values", testLdapXpathInjectionSkipsEscapedAndBoundValues],
  ["ldap-xpath-injection skips tests and other files", testLdapXpathInjectionSkipsTestsAndOtherFiles],
  ["ldap-xpath-injection can be disabled", testLdapXpathInjectionCanBeDisabled],
  ["upload-filename reports one finding per file", testUploadFilenameReportsOneFindingPerFile],
  ["upload-filename reads each framework", testUploadFilenameReadsEachFramework],
  ["upload-filename skips reduced and generated names", testUploadFilenameSkipsReducedAndGeneratedNames],
  ["upload-filename skips tests and docs", testUploadFilenameSkipsTestsAndDocs],
  ["upload-filename can be disabled", testUploadFilenameCanBeDisabled],
  ["reflected-xss reports one finding per file", testReflectedXssReportsOneFindingPerFile],
  ["reflected-xss reads each framework", testReflectedXssReadsEachFramework],
  ["reflected-xss skips escaped and non-HTML responses", testReflectedXssSkipsEscapedAndNonHtmlResponses],
  ["reflected-xss skips tests and docs", testReflectedXssSkipsTestsAndDocs],
  ["reflected-xss can be disabled", testReflectedXssCanBeDisabled],
  ["log-injection reports one finding per file", testLogInjectionReportsOneFindingPerFile],
  ["log-injection reads each language", testLogInjectionReadsEachLanguage],
  ["log-injection skips cleaned and structured values", testLogInjectionSkipsCleanedAndStructuredValues],
  ["log-injection skips tests and other files", testLogInjectionSkipsTestsAndOtherFiles],
  ["log-injection can be disabled", testLogInjectionCanBeDisabled],
  ["static-iv reports one finding per file", testStaticIvReportsOneFindingPerFile],
  ["static-iv reads each library", testStaticIvReadsEachLibrary],
  ["static-iv skips random IVs", testStaticIvSkipsRandomIvs],
  ["static-iv skips tests and docs", testStaticIvSkipsTestsAndDocs],
  ["static-iv can be disabled", testStaticIvCanBeDisabled],
  ["plaintext-password reports one finding per file", testPlaintextPasswordReportsOneFindingPerFile],
  ["plaintext-password reads each language", testPlaintextPasswordReadsEachLanguage],
  ["plaintext-password skips hashes and other checks", testPlaintextPasswordSkipsHashesAndOtherChecks],
  ["plaintext-password skips tests and other files", testPlaintextPasswordSkipsTestsAndOtherFiles],
  ["plaintext-password can be disabled", testPlaintextPasswordCanBeDisabled],
  ["admin-route-auth reports one finding per file", testAdminRouteAuthReportsOneFindingPerFile],
  ["admin-route-auth reads each framework", testAdminRouteAuthReadsEachFramework],
  ["admin-route-auth reports unguarded routes next to guarded ones", testAdminRouteAuthReportsUnguardedRoutesNextToGuardedOnes],
  ["admin-route-auth skips guarded routes", testAdminRouteAuthSkipsGuardedRoutes],
  ["admin-route-auth skips tests and can be disabled", testAdminRouteAuthSkipsTestsAndCanBeDisabled],
  ["zip-slip reports one finding per file", testZipSlipReportsOneFindingPerFile],
  ["zip-slip reads each language", testZipSlipReadsEachLanguage],
  ["zip-slip skips checked paths, filtered tar archives, and zip archives", testZipSlipSkipsCheckedPaths],
  ["zip-slip skips tests and can be disabled", testZipSlipSkipsTestsAndCanBeDisabled],
  ["regex-injection reports one finding per file", testRegexInjectionReportsOneFindingPerFile],
  ["regex-injection reads each language", testRegexInjectionReadsEachLanguage],
  ["regex-injection skips escaped and fixed patterns", testRegexInjectionSkipsEscapedAndFixedPatterns],
  ["regex-injection skips tests and can be disabled", testRegexInjectionSkipsTestsAndCanBeDisabled],
  ["electron-security reports one finding per file", testElectronSecurityReportsOneFindingPerFile],
  ["electron-security reads each setting", testElectronSecurityReadsEachSetting],
  ["electron-security skips safe settings and other tools", testElectronSecuritySkipsSafeSettingsAndOtherTools],
  ["electron-security skips tests and can be disabled", testElectronSecuritySkipsTestsAndCanBeDisabled],
  ["unsafe-reflection reports one finding per file", testUnsafeReflectionReportsOneFindingPerFile],
  ["unsafe-reflection reads each language", testUnsafeReflectionReadsEachLanguage],
  ["unsafe-reflection skips fixed tables and allowlists", testUnsafeReflectionSkipsFixedTablesAndAllowlists],
  ["unsafe-reflection skips tests and can be disabled", testUnsafeReflectionSkipsTestsAndCanBeDisabled],
  ["command-injection reports one finding per file", testCommandInjectionReportsOneFindingPerFile],
  ["command-injection reads each language", testCommandInjectionReadsEachLanguage],
  ["command-injection skips separate arguments and quoted values", testCommandInjectionSkipsArgumentsAndQuotedValues],
  ["command-injection skips tests and can be disabled", testCommandInjectionSkipsTestsAndCanBeDisabled],
  ["weak-password-hashing reports one finding per file", testWeakPasswordHashingReportsOneFindingPerFile],
  ["weak-password-hashing reads each language", testWeakPasswordHashingReadsEachLanguage],
  ["weak-password-hashing skips enough work and unknown values", testWeakPasswordHashingSkipsEnoughWorkAndUnknownValues],
  ["weak-password-hashing skips tests and can be disabled", testWeakPasswordHashingSkipsTestsAndCanBeDisabled],
  ["hardcoded-session-secret reports one finding per file", testHardcodedSessionSecretReportsOneFindingPerFile],
  ["hardcoded-session-secret reads each framework", testHardcodedSessionSecretReadsEachFramework],
  ["hardcoded-session-secret skips keys from elsewhere", testHardcodedSessionSecretSkipsKeysFromElsewhere],
  ["hardcoded-session-secret skips samples and can be disabled", testHardcodedSessionSecretSkipsSamplesAndCanBeDisabled],
  ["hardcoded-session-secret sees lines redaction rewrites", testHardcodedSessionSecretSeesLinesRedactionRewrites],
  ["jwt-without-expiry reports one finding per file", testJwtWithoutExpiryReportsOneFindingPerFile],
  ["jwt-without-expiry reads each library", testJwtWithoutExpiryReadsEachLibrary],
  ["jwt-without-expiry skips tokens that expire", testJwtWithoutExpirySkipsTokensThatExpire],
  ["jwt-without-expiry skips tests and can be disabled", testJwtWithoutExpirySkipsTestsAndCanBeDisabled],
  ["jwt-without-expiry sees lines redaction rewrites", testJwtWithoutExpirySeesLinesRedactionRewrites],
  ["weak-tls reports one finding per file", testWeakTlsReportsOneFindingPerFile],
  ["weak-tls reads each language", testWeakTlsReadsEachLanguage],
  ["weak-tls skips current settings", testWeakTlsSkipsCurrentSettings],
  ["weak-tls skips tests and can be disabled", testWeakTlsSkipsTestsAndCanBeDisabled],
  ["security-headers reports one finding per file", testSecurityHeadersReportsOneFindingPerFile],
  ["security-headers reads each framework", testSecurityHeadersReadsEachFramework],
  ["security-headers reports every kind when all headers are off", testSecurityHeadersReportsEveryKindWhenAllHeadersAreOff],
  ["security-headers skips strong settings", testSecurityHeadersSkipsStrongSettings],
  ["security-headers skips tests and can be disabled", testSecurityHeadersSkipsTestsAndCanBeDisabled],
  ["debug-endpoint reports one finding per file", testDebugEndpointReportsOneFindingPerFile],
  ["debug-endpoint reads each kind", testDebugEndpointReadsEachKind],
  ["debug-endpoint skips safe settings", testDebugEndpointSkipsSafeSettings],
  ["debug-endpoint skips tests and can be disabled", testDebugEndpointSkipsTestsAndCanBeDisabled],
  ["mobile-security reports one finding per file", testMobileSecurityReportsOneFindingPerFile],
  ["mobile-security reads each platform", testMobileSecurityReadsEachPlatform],
  ["mobile-security skips guarded and safe settings", testMobileSecuritySkipsGuardedAndSafeSettings],
  ["mobile-security skips tests and can be disabled", testMobileSecuritySkipsTestsAndCanBeDisabled],
  ["insecure-temp-file reports one finding per file", testInsecureTempFileReportsOneFindingPerFile],
  ["insecure-temp-file reads each language", testInsecureTempFileReadsEachLanguage],
  ["insecure-temp-file skips safe calls", testInsecureTempFileSkipsSafeCalls],
  ["insecure-temp-file skips tests and can be disabled", testInsecureTempFileSkipsTestsAndCanBeDisabled],
  ["public-env-secret reports one finding per file", testPublicEnvSecretReportsOneFindingPerFile],
  ["public-env-secret reads each framework", testPublicEnvSecretReadsEachFramework],
  ["public-env-secret skips public values", testPublicEnvSecretSkipsPublicValues],
  ["public-env-secret skips tests and can be disabled", testPublicEnvSecretSkipsTestsAndCanBeDisabled],
  ["public-env-secret sees lines redaction rewrites", testPublicEnvSecretSeesLinesRedactionRewrites],
  ["host-header reports one finding per file", testHostHeaderReportsOneFindingPerFile],
  ["host-header reads each framework", testHostHeaderReadsEachFramework],
  ["host-header skips safe uses", testHostHeaderSkipsSafeUses],
  ["host-header skips tests and can be disabled", testHostHeaderSkipsTestsAndCanBeDisabled],
  ["unsafe-html-config reports one finding per file", testUnsafeHtmlConfigReportsOneFindingPerFile],
  ["unsafe-html-config reads each library", testUnsafeHtmlConfigReadsEachLibrary],
  ["unsafe-html-config skips safe settings", testUnsafeHtmlConfigSkipsSafeSettings],
  ["unsafe-html-config skips tests and can be disabled", testUnsafeHtmlConfigSkipsTestsAndCanBeDisabled],
  ["websocket-origin reports one finding per file", testWebsocketOriginReportsOneFindingPerFile],
  ["websocket-origin reads each framework", testWebsocketOriginReadsEachFramework],
  ["websocket-origin skips origin checks", testWebsocketOriginSkipsOriginChecks],
  ["websocket-origin skips tests and can be disabled", testWebsocketOriginSkipsTestsAndCanBeDisabled],
  ["weak-password-policy reports one finding per file", testWeakPasswordPolicyReportsOneFindingPerFile],
  ["weak-password-policy reads each framework", testWeakPasswordPolicyReadsEachFramework],
  ["weak-password-policy skips strong policies", testWeakPasswordPolicySkipsStrongPolicies],
  ["weak-password-policy skips tests and can be disabled", testWeakPasswordPolicySkipsTestsAndCanBeDisabled],
  ["request-size-limit reports one finding per file", testRequestSizeLimitReportsOneFindingPerFile],
  ["request-size-limit reads each server", testRequestSizeLimitReadsEachServer],
  ["request-size-limit skips bounded limits", testRequestSizeLimitSkipsBoundedLimits],
  ["request-size-limit skips tests and can be disabled", testRequestSizeLimitSkipsTestsAndCanBeDisabled],
  ["token-storage reports one finding per file", testTokenStorageReportsOneFindingPerFile],
  ["token-storage reads each platform", testTokenStorageReadsEachPlatform],
  ["token-storage skips other values", testTokenStorageSkipsOtherValues],
  ["token-storage skips tests and can be disabled", testTokenStorageSkipsTestsAndCanBeDisabled],
  ["token-storage sees lines redaction rewrites", testTokenStorageSeesLinesRedactionRewrites],
  ["long-session reports one finding per file", testLongSessionReportsOneFindingPerFile],
  ["long-session reads each framework", testLongSessionReadsEachFramework],
  ["long-session skips short and long-by-design lifetimes", testLongSessionSkipsShortAndLongByDesign],
  ["long-session skips tests and can be disabled", testLongSessionSkipsTestsAndCanBeDisabled],
  ["long-session sees lines redaction rewrites", testLongSessionSeesLinesRedactionRewrites],
  ["open-access reports one finding per file", testOpenAccessReportsOneFindingPerFile],
  ["open-access reads each framework", testOpenAccessReadsEachFramework],
  ["open-access skips scoped access", testOpenAccessSkipsScopedAccess],
  ["open-access skips tests and can be disabled", testOpenAccessSkipsTestsAndCanBeDisabled],
  ["brute-force-protection reports one finding per file", testBruteForceProtectionReportsOneFindingPerFile],
  ["brute-force-protection reads each framework", testBruteForceProtectionReadsEachFramework],
  ["brute-force-protection skips active limits", testBruteForceProtectionSkipsActiveLimits],
  ["brute-force-protection skips tests and can be disabled", testBruteForceProtectionSkipsTestsAndCanBeDisabled],
  ["ssh-host-key reports one finding per file", testSshHostKeyReportsOneFindingPerFile],
  ["ssh-host-key reads each tool", testSshHostKeyReadsEachTool],
  ["ssh-host-key skips checked connections", testSshHostKeySkipsCheckedConnections],
  ["ssh-host-key skips tests and can be disabled", testSshHostKeySkipsTestsAndCanBeDisabled],
  ["grpc-plaintext reports one finding per file", testGrpcPlaintextReportsOneFindingPerFile],
  ["grpc-plaintext reads each language", testGrpcPlaintextReadsEachLanguage],
  ["grpc-plaintext skips local and chosen plaintext", testGrpcPlaintextSkipsLocalAndChosenPlaintext],
  ["grpc-plaintext skips tests and can be disabled", testGrpcPlaintextSkipsTestsAndCanBeDisabled],
  ["service-auth-disabled reports one finding per file", testServiceAuthDisabledReportsOneFindingPerFile],
  ["service-auth-disabled reads each service", testServiceAuthDisabledReadsEachService],
  ["service-auth-disabled skips authenticated and throwaway setups", testServiceAuthDisabledSkipsAuthenticatedAndThrowawaySetups],
  ["service-auth-disabled skips tests and can be disabled", testServiceAuthDisabledSkipsTestsAndCanBeDisabled],
  ["error-details reports one finding per file", testErrorDetailsReportsOneFindingPerFile],
  ["error-details reads each framework and setting", testErrorDetailsReadsEachFrameworkAndSetting],
  ["error-details skips guarded and safe code", testErrorDetailsSkipsGuardedAndSafeCode],
  ["error-details skips tests and can be disabled", testErrorDetailsSkipsTestsAndCanBeDisabled],
  ["subresource-integrity reports one finding per file", testSubresourceIntegrityReportsOneFindingPerFile],
  ["subresource-integrity reads each kind of page", testSubresourceIntegrityReadsEachKindOfPage],
  ["subresource-integrity skips hashed and other files", testSubresourceIntegritySkipsHashedAndOtherFiles],
  ["subresource-integrity skips tests and can be disabled", testSubresourceIntegritySkipsTestsAndCanBeDisabled],
  ["directory-listing reports one finding per file", testDirectoryListingReportsOneFindingPerFile],
  ["directory-listing reads each server", testDirectoryListingReadsEachServer],
  ["directory-listing skips listing off and guarded code", testDirectoryListingSkipsListingOffAndGuardedCode],
  ["directory-listing skips tests and can be disabled", testDirectoryListingSkipsTestsAndCanBeDisabled],
  ["weak-key-size reports one finding per file", testWeakKeySizeReportsOneFindingPerFile],
  ["weak-key-size reads each language and tool", testWeakKeySizeReadsEachLanguageAndTool],
  ["weak-key-size skips strong keys and other sizes", testWeakKeySizeSkipsStrongKeysAndOtherSizes],
  ["weak-key-size skips tests and can be disabled", testWeakKeySizeSkipsTestsAndCanBeDisabled],
  ["spoofable-client-ip reports one finding per file", testSpoofableClientIpReportsOneFindingPerFile],
  ["spoofable-client-ip reads each platform", testSpoofableClientIpReadsEachPlatform],
  ["spoofable-client-ip skips trusted proxies and other reads", testSpoofableClientIpSkipsTrustedProxiesAndOtherReads],
  ["spoofable-client-ip skips tests and can be disabled", testSpoofableClientIpSkipsTestsAndCanBeDisabled],
  ["hardcoded-crypto-key reports one finding per file", testHardcodedCryptoKeyReportsOneFindingPerFile],
  ["hardcoded-crypto-key reads each library", testHardcodedCryptoKeyReadsEachLibrary],
  ["hardcoded-crypto-key skips keys from outside the code", testHardcodedCryptoKeySkipsKeysFromOutsideTheCode],
  ["hardcoded-crypto-key finds keys before redaction", testHardcodedCryptoKeyFindsKeysBeforeRedaction],
  ["hardcoded-crypto-key can be disabled", testHardcodedCryptoKeyCanBeDisabled],
  ["database-tls-disabled reports one finding per file", testDatabaseTlsDisabledReportsOneFindingPerFile],
  ["database-tls-disabled reads each driver", testDatabaseTlsDisabledReadsEachDriver],
  ["database-tls-disabled skips local and secure connections", testDatabaseTlsDisabledSkipsLocalAndSecureConnections],
  ["database-tls-disabled skips tests and can be disabled", testDatabaseTlsDisabledSkipsTestsAndCanBeDisabled],
  ["plaintext-credentials reports one finding per file", testPlaintextCredentialsReportsOneFindingPerFile],
  ["plaintext-credentials reads each client", testPlaintextCredentialsReadsEachClient],
  ["plaintext-credentials skips TLS and local servers", testPlaintextCredentialsSkipsTlsAndLocalServers],
  ["plaintext-credentials can be disabled", testPlaintextCredentialsCanBeDisabled],
  ["weak-oauth-flow reports one finding per file", testWeakOauthFlowReportsOneFindingPerFile],
  ["weak-oauth-flow reads each setting", testWeakOauthFlowReadsEachSetting],
  ["weak-oauth-flow skips the code flow and other settings", testWeakOauthFlowSkipsTheCodeFlowAndOtherSettings],
  ["weak-oauth-flow can be disabled", testWeakOauthFlowCanBeDisabled],
  ["static-root-exposure reports one finding per file", testStaticRootExposureReportsOneFindingPerFile],
  ["static-root-exposure reads each framework", testStaticRootExposureReadsEachFramework],
  ["static-root-exposure skips public folders", testStaticRootExposureSkipsPublicFolders],
  ["static-root-exposure skips tests and can be disabled", testStaticRootExposureSkipsTestsAndCanBeDisabled],
  ["host-path-mount reports one finding per file", testHostPathMountReportsOneFindingPerFile],
  ["host-path-mount reads each format", testHostPathMountReadsEachFormat],
  ["host-path-mount skips narrow paths and other setups", testHostPathMountSkipsNarrowPathsAndOtherSetups],
  ["host-path-mount skips tests and can be disabled", testHostPathMountSkipsTestsAndCanBeDisabled],
  ["insecure-package-source reports one finding per file", testInsecurePackageSourceReportsOneFindingPerFile],
  ["insecure-package-source reads each manager", testInsecurePackageSourceReadsEachManager],
  ["insecure-package-source skips checked sources and other commands", testInsecurePackageSourceSkipsCheckedSourcesAndOtherCommands],
  ["insecure-package-source skips tests and can be disabled", testInsecurePackageSourceSkipsTestsAndCanBeDisabled],
  ["unauthenticated-function reports one finding per file", testUnauthenticatedFunctionReportsOneFindingPerFile],
  ["unauthenticated-function reads each platform", testUnauthenticatedFunctionReadsEachPlatform],
  ["unauthenticated-function skips authenticated functions", testUnauthenticatedFunctionSkipsAuthenticatedFunctions],
  ["unauthenticated-function can be disabled", testUnauthenticatedFunctionCanBeDisabled],
  ["dev-console-exposed reports one finding per file", testDevConsoleExposedReportsOneFindingPerFile],
  ["dev-console-exposed warns for the H2 console alone", testDevConsoleExposedWarnsForTheH2ConsoleAlone],
  ["dev-console-exposed reads each framework", testDevConsoleExposedReadsEachFramework],
  ["dev-console-exposed skips safe settings", testDevConsoleExposedSkipsSafeSettings],
  ["dev-console-exposed skips tests and can be disabled", testDevConsoleExposedSkipsTestsAndCanBeDisabled],
  ["ssh-server-config reports one finding per file", testSshServerConfigReportsOneFindingPerFile],
  ["ssh-server-config reports empty passwords as high", testSshServerConfigReportsEmptyPasswordsAsHigh],
  ["ssh-server-config reads each writer", testSshServerConfigReadsEachWriter],
  ["ssh-server-config skips safe settings", testSshServerConfigSkipsSafeSettings],
  ["ssh-server-config skips tests and can be disabled", testSshServerConfigSkipsTestsAndCanBeDisabled],
  ["unconfined-container reports one finding per file", testUnconfinedContainerReportsOneFindingPerFile],
  ["unconfined-container reads each setting", testUnconfinedContainerReadsEachSetting],
  ["unconfined-container skips confined containers", testUnconfinedContainerSkipsConfinedContainers],
  ["unconfined-container skips tests and can be disabled", testUnconfinedContainerSkipsTestsAndCanBeDisabled],
  ["mesh-mtls-disabled reports one finding per file", testMeshMtlsDisabledReportsOneFindingPerFile],
  ["mesh-mtls-disabled reads each mesh", testMeshMtlsDisabledReadsEachMesh],
  ["mesh-mtls-disabled skips strict meshes", testMeshMtlsDisabledSkipsStrictMeshes],
  ["mesh-mtls-disabled skips tests and can be disabled", testMeshMtlsDisabledSkipsTestsAndCanBeDisabled],
  ["ops-tool-auth reports one finding per file", testOpsToolAuthReportsOneFindingPerFile],
  ["ops-tool-auth reports code execution as high", testOpsToolAuthReportsCodeExecutionAsHigh],
  ["ops-tool-auth reads each tool", testOpsToolAuthReadsEachTool],
  ["ops-tool-auth skips safe settings", testOpsToolAuthSkipsSafeSettings],
  ["ops-tool-auth skips tests and can be disabled", testOpsToolAuthSkipsTestsAndCanBeDisabled],
  ["public-cluster-api reports one finding per file", testPublicClusterApiReportsOneFindingPerFile],
  ["public-cluster-api reads each platform", testPublicClusterApiReadsEachPlatform],
  ["public-cluster-api skips limited APIs", testPublicClusterApiSkipsLimitedApis],
  ["public-cluster-api skips tests and can be disabled", testPublicClusterApiSkipsTestsAndCanBeDisabled],
  ["broker-plaintext-auth reports one finding per file", testBrokerPlaintextAuthReportsOneFindingPerFile],
  ["broker-plaintext-auth reads each broker", testBrokerPlaintextAuthReadsEachBroker],
  ["broker-plaintext-auth skips safe connections", testBrokerPlaintextAuthSkipsSafeConnections],
  ["broker-plaintext-auth skips tests and can be disabled", testBrokerPlaintextAuthSkipsTestsAndCanBeDisabled],
  ["public-resource-policy reports one finding per file", testPublicResourcePolicyReportsOneFindingPerFile],
  ["public-resource-policy warns for read-only access", testPublicResourcePolicyWarnsForReadOnlyAccess],
  ["public-resource-policy reads each format", testPublicResourcePolicyReadsEachFormat],
  ["public-resource-policy skips limited policies", testPublicResourcePolicySkipsLimitedPolicies],
  ["public-resource-policy skips tests and can be disabled", testPublicResourcePolicySkipsTestsAndCanBeDisabled],
  ["plain-http-endpoint reports one finding per file", testPlainHttpEndpointReportsOneFindingPerFile],
  ["plain-http-endpoint reads each platform", testPlainHttpEndpointReadsEachPlatform],
  ["plain-http-endpoint skips redirects and HTTPS", testPlainHttpEndpointSkipsRedirectsAndHttps],
  ["plain-http-endpoint skips tests and can be disabled", testPlainHttpEndpointSkipsTestsAndCanBeDisabled],
  ["unpinned-deploy-image reports one finding per file", testUnpinnedDeployImageReportsOneFindingPerFile],
  ["unpinned-deploy-image reads each platform", testUnpinnedDeployImageReadsEachPlatform],
  ["unpinned-deploy-image skips pinned images", testUnpinnedDeployImageSkipsPinnedImages],
  ["unpinned-deploy-image skips tests and can be disabled", testUnpinnedDeployImageSkipsTestsAndCanBeDisabled],
  ["saml-validation-disabled reports one finding per file", testSamlValidationDisabledReportsOneFindingPerFile],
  ["saml-validation-disabled warns for other checks", testSamlValidationDisabledWarnsForOtherChecks],
  ["saml-validation-disabled reads each library", testSamlValidationDisabledReadsEachLibrary],
  ["saml-validation-disabled skips safe settings", testSamlValidationDisabledSkipsSafeSettings],
  ["saml-validation-disabled skips tests and can be disabled", testSamlValidationDisabledSkipsTestsAndCanBeDisabled],
  ["polymorphic-deserialization reports one finding per file", testPolymorphicDeserializationReportsOneFindingPerFile],
  ["polymorphic-deserialization reads each library", testPolymorphicDeserializationReadsEachLibrary],
  ["polymorphic-deserialization skips safe settings", testPolymorphicDeserializationSkipsSafeSettings],
  ["polymorphic-deserialization skips tests and can be disabled", testPolymorphicDeserializationSkipsTestsAndCanBeDisabled],
  ["ci-script-injection reports one finding per file", testCiScriptInjectionReportsOneFindingPerFile],
  ["ci-script-injection reads each system", testCiScriptInjectionReadsEachSystem],
  ["ci-script-injection skips safe uses", testCiScriptInjectionSkipsSafeUses],
  ["ci-script-injection can be disabled", testCiScriptInjectionCanBeDisabled],
  ["iam-privilege-escalation reports one finding per file", testIamPrivilegeEscalationReportsOneFindingPerFile],
  ["iam-privilege-escalation reads each format", testIamPrivilegeEscalationReadsEachFormat],
  ["iam-privilege-escalation skips limited statements", testIamPrivilegeEscalationSkipsLimitedStatements],
  ["iam-privilege-escalation skips tests and can be disabled", testIamPrivilegeEscalationSkipsTestsAndCanBeDisabled],
  ["session-id-in-url reports one finding per file", testSessionIdInUrlReportsOneFindingPerFile],
  ["session-id-in-url reads each platform", testSessionIdInUrlReadsEachPlatform],
  ["session-id-in-url skips cookie sessions", testSessionIdInUrlSkipsCookieSessions],
  ["session-id-in-url skips tests and can be disabled", testSessionIdInUrlSkipsTestsAndCanBeDisabled],
  ["llm-code-execution reports one finding per file", testLlmCodeExecutionReportsOneFindingPerFile],
  ["llm-code-execution reads each framework", testLlmCodeExecutionReadsEachFramework],
  ["llm-code-execution skips sandboxed agents", testLlmCodeExecutionSkipsSandboxedAgents],
  ["llm-code-execution skips tests and can be disabled", testLlmCodeExecutionSkipsTestsAndCanBeDisabled],
  ["untrusted-model-code reports one finding per file", testUntrustedModelCodeReportsOneFindingPerFile],
  ["untrusted-model-code reads each loader", testUntrustedModelCodeReadsEachLoader],
  ["untrusted-model-code skips safe loading", testUntrustedModelCodeSkipsSafeLoading],
  ["untrusted-model-code skips tests and can be disabled", testUntrustedModelCodeSkipsTestsAndCanBeDisabled],
  ["kubernetes-secret-values reports one finding per file", testKubernetesSecretValuesReportsOneFindingPerFile],
  ["kubernetes-secret-values reads each form", testKubernetesSecretValuesReadsEachForm],
  ["kubernetes-secret-values skips placeholders and encrypted secrets", testKubernetesSecretValuesSkipsPlaceholdersAndEncryptedSecrets],
  ["kubernetes-secret-values finds values before redaction", testKubernetesSecretValuesFindsValuesBeforeRedaction],
  ["kubernetes-secret-values skips tests and can be disabled", testKubernetesSecretValuesSkipsTestsAndCanBeDisabled],
  ["deployment-env-secret reports one finding per file", testDeploymentEnvSecretReportsOneFindingPerFile],
  ["deployment-env-secret reads each format", testDeploymentEnvSecretReadsEachFormat],
  ["deployment-env-secret skips references and placeholders", testDeploymentEnvSecretSkipsReferencesAndPlaceholders],
  ["deployment-env-secret finds values before redaction", testDeploymentEnvSecretFindsValuesBeforeRedaction],
  ["deployment-env-secret skips tests and can be disabled", testDeploymentEnvSecretSkipsTestsAndCanBeDisabled],
  ["iac-hardcoded-password reports one finding per file", testIacHardcodedPasswordReportsOneFindingPerFile],
  ["iac-hardcoded-password reads each format", testIacHardcodedPasswordReadsEachFormat],
  ["iac-hardcoded-password skips references and placeholders", testIacHardcodedPasswordSkipsReferencesAndPlaceholders],
  ["iac-hardcoded-password finds values before redaction", testIacHardcodedPasswordFindsValuesBeforeRedaction],
  ["iac-hardcoded-password skips tests and can be disabled", testIacHardcodedPasswordSkipsTestsAndCanBeDisabled],
  ["app-config-secret reports one finding per file", testAppConfigSecretReportsOneFindingPerFile],
  ["app-config-secret reads each framework", testAppConfigSecretReadsEachFramework],
  ["app-config-secret skips references and placeholders", testAppConfigSecretSkipsReferencesAndPlaceholders],
  ["app-config-secret finds values before redaction", testAppConfigSecretFindsValuesBeforeRedaction],
  ["app-config-secret skips tests and can be disabled", testAppConfigSecretSkipsTestsAndCanBeDisabled],
  ["ci-config-secret reports one finding per file", testCiConfigSecretReportsOneFindingPerFile],
  ["ci-config-secret reads each pipeline", testCiConfigSecretReadsEachPipeline],
  ["ci-config-secret skips secret references and services", testCiConfigSecretSkipsSecretReferencesAndServices],
  ["ci-config-secret finds values before redaction", testCiConfigSecretFindsValuesBeforeRedaction],
  ["ci-config-secret skips examples and can be disabled", testCiConfigSecretSkipsExamplesAndCanBeDisabled],
  ["workflow-credential-exposure reports one finding per file", testWorkflowCredentialExposureReportsOneFindingPerFile],
  ["workflow-credential-exposure reads each exposure", testWorkflowCredentialExposureReadsEachExposure],
  ["workflow-credential-exposure skips safe workflows", testWorkflowCredentialExposureSkipsSafeWorkflows],
  ["workflow-credential-exposure can be disabled", testWorkflowCredentialExposureCanBeDisabled],
  ["android-exported-component reports one finding per file", testAndroidExportedComponentReportsOneFindingPerFile],
  ["android-exported-component reads each kind", testAndroidExportedComponentReadsEachKind],
  ["android-exported-component skips protected components", testAndroidExportedComponentSkipsProtectedComponents],
  ["android-exported-component skips tests and can be disabled", testAndroidExportedComponentSkipsTestsAndCanBeDisabled],
  ["mobile-data-protection reports one finding per file", testMobileDataProtectionReportsOneFindingPerFile],
  ["mobile-data-protection reads each platform", testMobileDataProtectionReadsEachPlatform],
  ["mobile-data-protection skips protected data", testMobileDataProtectionSkipsProtectedData],
  ["mobile-data-protection skips tests and can be disabled", testMobileDataProtectionSkipsTestsAndCanBeDisabled],
  ["mcp-server-config reports one finding per file", testMcpServerConfigReportsOneFindingPerFile],
  ["mcp-server-config reads each risk", testMcpServerConfigReadsEachRisk],
  ["mcp-server-config skips safe configs", testMcpServerConfigSkipsSafeConfigs],
  ["mcp-server-config finds tokens before redaction", testMcpServerConfigFindsTokensBeforeRedaction],
  ["mcp-server-config skips examples and can be disabled", testMcpServerConfigSkipsExamplesAndCanBeDisabled],
  ["agent-auto-approve reports one finding per file", testAgentAutoApproveReportsOneFindingPerFile],
  ["agent-auto-approve reads each agent", testAgentAutoApproveReadsEachAgent],
  ["agent-auto-approve skips narrow permissions", testAgentAutoApproveSkipsNarrowPermissions],
  ["agent-auto-approve skips examples and can be disabled", testAgentAutoApproveSkipsExamplesAndCanBeDisabled],
  ["package-install-script reports one finding per file", testPackageInstallScriptReportsOneFindingPerFile],
  ["package-install-script reads each hook", testPackageInstallScriptReadsEachHook],
  ["package-install-script skips usual and private packages", testPackageInstallScriptSkipsUsualAndPrivatePackages],
  ["package-install-script skips tests and can be disabled", testPackageInstallScriptSkipsTestsAndCanBeDisabled],
  ["ci-oidc-trust reports one finding per file", testCiOidcTrustReportsOneFindingPerFile],
  ["ci-oidc-trust reads each format", testCiOidcTrustReadsEachFormat],
  ["ci-oidc-trust skips named owners and other issuers", testCiOidcTrustSkipsNamedOwnersAndOtherIssuers],
  ["ci-oidc-trust skips tests and can be disabled", testCiOidcTrustSkipsTestsAndCanBeDisabled],
  ["configmap-secret reports one finding per file", testConfigMapSecretReportsOneFindingPerFile],
  ["configmap-secret reads each form", testConfigMapSecretReadsEachForm],
  ["configmap-secret skips references and placeholders", testConfigMapSecretSkipsReferencesAndPlaceholders],
  ["configmap-secret finds values before redaction", testConfigMapSecretFindsValuesBeforeRedaction],
  ["configmap-secret skips tests and can be disabled", testConfigMapSecretSkipsTestsAndCanBeDisabled],
  ["public-snapshot reports one finding per file", testPublicSnapshotReportsOneFindingPerFile],
  ["public-snapshot reads each form", testPublicSnapshotReadsEachForm],
  ["public-snapshot skips accounts and removals", testPublicSnapshotSkipsAccountsAndRemovals],
  ["public-snapshot skips tests and can be disabled", testPublicSnapshotSkipsTestsAndCanBeDisabled],
  ["kubernetes-control-plane reports one finding per file", testKubernetesControlPlaneReportsOneFindingPerFile],
  ["kubernetes-control-plane reads each setting", testKubernetesControlPlaneReadsEachSetting],
  ["kubernetes-control-plane skips safe settings and checks", testKubernetesControlPlaneSkipsSafeSettingsAndChecks],
  ["kubernetes-control-plane skips tests and can be disabled", testKubernetesControlPlaneSkipsTestsAndCanBeDisabled],
  ["public-load-balancer reports one finding per file", testPublicLoadBalancerReportsOneFindingPerFile],
  ["public-load-balancer reads each form", testPublicLoadBalancerReadsEachForm],
  ["public-load-balancer skips private and web services", testPublicLoadBalancerSkipsPrivateAndWebServices],
  ["public-load-balancer skips tests and can be disabled", testPublicLoadBalancerSkipsTestsAndCanBeDisabled],
  ["compose-published-port reports one finding per file", testComposePublishedPortReportsOneFindingPerFile],
  ["compose-published-port reads each form", testComposePublishedPortReadsEachForm],
  ["compose-published-port skips private bindings and development", testComposePublishedPortSkipsPrivateBindingsAndDevelopment],
  ["compose-published-port skips tests and can be disabled", testComposePublishedPortSkipsTestsAndCanBeDisabled],
  ["jwt-signature-bypass reports one finding per file", testJwtSignatureBypassReportsOneFindingPerFile],
  ["jwt-signature-bypass reads each library", testJwtSignatureBypassReadsEachLibrary],
  ["jwt-signature-bypass skips verified and explained uses", testJwtSignatureBypassSkipsVerifiedAndExplainedUses],
  ["jwt-signature-bypass skips tests and can be disabled", testJwtSignatureBypassSkipsTestsAndCanBeDisabled],
  ["self-hosted-pr-runner reports one finding per file", testSelfHostedPrRunnerReportsOneFindingPerFile],
  ["self-hosted-pr-runner reads each form", testSelfHostedPrRunnerReadsEachForm],
  ["self-hosted-pr-runner skips guarded and hosted jobs", testSelfHostedPrRunnerSkipsGuardedAndHostedJobs],
  ["self-hosted-pr-runner skips examples and can be disabled", testSelfHostedPrRunnerSkipsExamplesAndCanBeDisabled],
  ["workflow-artifact-poisoning reports one finding per file", testWorkflowArtifactPoisoningReportsOneFindingPerFile],
  ["workflow-artifact-poisoning reads each download", testWorkflowArtifactPoisoningReadsEachDownload],
  ["workflow-artifact-poisoning skips separate directories and trusted runs", testWorkflowArtifactPoisoningSkipsSeparateDirectoriesAndTrustedRuns],
  ["workflow-artifact-poisoning skips examples and can be disabled", testWorkflowArtifactPoisoningSkipsExamplesAndCanBeDisabled],
  ["privileged-pr-checkout reports one finding per file", testPrivilegedPrCheckoutReportsOneFindingPerFile],
  ["privileged-pr-checkout reads each command", testPrivilegedPrCheckoutReadsEachCommand],
  ["privileged-pr-checkout skips maintainer jobs and pull request triggers", testPrivilegedPrCheckoutSkipsMaintainerJobsAndPullRequestTriggers],
  ["privileged-pr-checkout skips examples and can be disabled", testPrivilegedPrCheckoutSkipsExamplesAndCanBeDisabled],
  ["ai-service-exposure reports one finding per file", testAiServiceExposureReportsOneFindingPerFile],
  ["ai-service-exposure reads each service", testAiServiceExposureReadsEachService],
  ["ai-service-exposure skips containers and authenticated services", testAiServiceExposureSkipsContainersAndAuthenticatedServices],
  ["ai-service-exposure skips tests and can be disabled", testAiServiceExposureSkipsTestsAndCanBeDisabled],
  ["unpinned-remote-source reports one finding per file", testUnpinnedRemoteSourceReportsOneFindingPerFile],
  ["unpinned-remote-source reads each source", testUnpinnedRemoteSourceReadsEachSource],
  ["unpinned-remote-source skips pinned and local sources", testUnpinnedRemoteSourceSkipsPinnedAndLocalSources],
  ["unpinned-remote-source skips tests and can be disabled", testUnpinnedRemoteSourceSkipsTestsAndCanBeDisabled],
  ["terraform-sensitive-value reports one finding per file", testTerraformSensitiveValueReportsOneFindingPerFile],
  ["terraform-sensitive-value reads each form", testTerraformSensitiveValueReadsEachForm],
  ["terraform-sensitive-value skips marked and non-secret values", testTerraformSensitiveValueSkipsMarkedAndNonSecretValues],
  ["terraform-sensitive-value skips tests and can be disabled", testTerraformSensitiveValueSkipsTestsAndCanBeDisabled],
  ["release-cache-poisoning reports one finding per file", testReleaseCachePoisoningReportsOneFindingPerFile],
  ["release-cache-poisoning reads each cache", testReleaseCachePoisoningReadsEachCache],
  ["release-cache-poisoning skips checks and uncached releases", testReleaseCachePoisoningSkipsChecksAndUncachedReleases],
  ["release-cache-poisoning skips examples and can be disabled", testReleaseCachePoisoningSkipsExamplesAndCanBeDisabled],
  ["production-source-map reports one finding per file", testProductionSourceMapReportsOneFindingPerFile],
  ["production-source-map reads each tool", testProductionSourceMapReadsEachTool],
  ["production-source-map skips hidden, development, and library maps", testProductionSourceMapSkipsHiddenDevelopmentAndLibraryMaps],
  ["production-source-map skips tests and can be disabled", testProductionSourceMapSkipsTestsAndCanBeDisabled],
  ["browser-secret-key reports one finding per file", testBrowserSecretKeyReportsOneFindingPerFile],
  ["browser-secret-key reads each source", testBrowserSecretKeyReadsEachSource],
  ["browser-secret-key skips user keys and server code", testBrowserSecretKeySkipsUserKeysAndServerCode],
  ["browser-secret-key skips tests and can be disabled", testBrowserSecretKeySkipsTestsAndCanBeDisabled],
  ["ingress-snippet-annotations reports one finding per file", testIngressSnippetAnnotationsReportsOneFindingPerFile],
  ["ingress-snippet-annotations reads each form", testIngressSnippetAnnotationsReadsEachForm],
  ["ingress-snippet-annotations skips safe and templated settings", testIngressSnippetAnnotationsSkipsSafeAndTemplatedSettings],
  ["ingress-snippet-annotations skips tests and can be disabled", testIngressSnippetAnnotationsSkipsTestsAndCanBeDisabled],
  ["spoofable-bot-check reports one finding per file", testSpoofableBotCheckReportsOneFindingPerFile],
  ["spoofable-bot-check reads each form", testSpoofableBotCheckReadsEachForm],
  ["spoofable-bot-check skips author checks and unprivileged triggers", testSpoofableBotCheckSkipsAuthorChecksAndUnprivilegedTriggers],
  ["spoofable-bot-check skips examples and can be disabled", testSpoofableBotCheckSkipsExamplesAndCanBeDisabled],
  ["workflow-all-secrets reports one finding per file", testWorkflowAllSecretsReportsOneFindingPerFile],
  ["workflow-all-secrets reads each form", testWorkflowAllSecretsReadsEachForm],
  ["workflow-all-secrets skips named secrets", testWorkflowAllSecretsSkipsNamedSecrets],
  ["workflow-all-secrets skips examples and can be disabled", testWorkflowAllSecretsSkipsExamplesAndCanBeDisabled],
  ["nginx-config-risk reports one finding per file", testNginxConfigRiskReportsOneFindingPerFile],
  ["nginx-config-risk reads each risk", testNginxConfigRiskReadsEachRisk],
  ["nginx-config-risk skips safe settings", testNginxConfigRiskSkipsSafeSettings],
  ["nginx-config-risk skips tests and can be disabled", testNginxConfigRiskSkipsTestsAndCanBeDisabled],
  ["open-proxy reports one finding per file", testOpenProxyReportsOneFindingPerFile],
  ["open-proxy reads each server", testOpenProxyReadsEachServer],
  ["open-proxy skips restricted proxies", testOpenProxySkipsRestrictedProxies],
  ["open-proxy skips tests and can be disabled", testOpenProxySkipsTestsAndCanBeDisabled],
  ["webview-js-bridge reports one finding per file", testWebviewJsBridgeReportsOneFindingPerFile],
  ["webview-js-bridge reads each source", testWebviewJsBridgeReadsEachSource],
  ["webview-js-bridge skips trusted pages", testWebviewJsBridgeSkipsTrustedPages],
  ["webview-js-bridge skips tests and can be disabled", testWebviewJsBridgeSkipsTestsAndCanBeDisabled],
  ["remote-shell-no-auth reports one finding per file", testRemoteShellNoAuthReportsOneFindingPerFile],
  ["remote-shell-no-auth reads each tool", testRemoteShellNoAuthReadsEachTool],
  ["remote-shell-no-auth skips local and authenticated tools", testRemoteShellNoAuthSkipsLocalAndAuthenticatedTools],
  ["remote-shell-no-auth skips tests and can be disabled", testRemoteShellNoAuthSkipsTestsAndCanBeDisabled],
  ["long-lived-cloud-key reports one finding per file", testLongLivedCloudKeyReportsOneFindingPerFile],
  ["long-lived-cloud-key reads each form", testLongLivedCloudKeyReadsEachForm],
  ["long-lived-cloud-key skips references and federation", testLongLivedCloudKeySkipsReferencesAndFederation],
  ["long-lived-cloud-key skips tests and can be disabled", testLongLivedCloudKeySkipsTestsAndCanBeDisabled],
  ["allow-all-network-policy reports one finding per file", testAllowAllNetworkPolicyReportsOneFindingPerFile],
  ["allow-all-network-policy reads each policy", testAllowAllNetworkPolicyReadsEachPolicy],
  ["allow-all-network-policy skips scoped policies", testAllowAllNetworkPolicySkipsScopedPolicies],
  ["allow-all-network-policy skips tests and can be disabled", testAllowAllNetworkPolicySkipsTestsAndCanBeDisabled],
  ["cognito-guest-access reports one finding per file", testCognitoGuestAccessReportsOneFindingPerFile],
  ["cognito-guest-access reads each form", testCognitoGuestAccessReadsEachForm],
  ["cognito-guest-access skips closed pools", testCognitoGuestAccessSkipsClosedPools],
  ["cognito-guest-access skips tests and can be disabled", testCognitoGuestAccessSkipsTestsAndCanBeDisabled],
  ["gcp-default-service-account reports one finding per file", testGcpDefaultServiceAccountReportsOneFindingPerFile],
  ["gcp-default-service-account reads each form", testGcpDefaultServiceAccountReadsEachForm],
  ["gcp-default-service-account skips dedicated accounts", testGcpDefaultServiceAccountSkipsDedicatedAccounts],
  ["gcp-default-service-account skips tests and can be disabled", testGcpDefaultServiceAccountSkipsTestsAndCanBeDisabled],
  ["long-lived-service-account-token reports one finding per file", testLongLivedServiceAccountTokenReportsOneFindingPerFile],
  ["long-lived-service-account-token reads each form", testLongLivedServiceAccountTokenReadsEachForm],
  ["long-lived-service-account-token skips lookups and short tokens", testLongLivedServiceAccountTokenSkipsLookupsAndShortTokens],
  ["long-lived-service-account-token skips tests and can be disabled", testLongLivedServiceAccountTokenSkipsTestsAndCanBeDisabled],
  ["mqtt-anonymous-access reports one finding per file", testMqttAnonymousAccessReportsOneFindingPerFile],
  ["mqtt-anonymous-access reads each form", testMqttAnonymousAccessReadsEachForm],
  ["mqtt-anonymous-access skips local and authenticated brokers", testMqttAnonymousAccessSkipsLocalAndAuthenticatedBrokers],
  ["mqtt-anonymous-access skips tests and can be disabled", testMqttAnonymousAccessSkipsTestsAndCanBeDisabled],
  ["remote-debugger-exposed reports one finding per file", testRemoteDebuggerExposedReportsOneFindingPerFile],
  ["remote-debugger-exposed reads each debugger", testRemoteDebuggerExposedReadsEachDebugger],
  ["remote-debugger-exposed skips local and client modes", testRemoteDebuggerExposedSkipsLocalAndClientModes],
  ["remote-debugger-exposed skips development and can be disabled", testRemoteDebuggerExposedSkipsDevelopmentAndCanBeDisabled],
  ["open-file-share reports one finding per file", testOpenFileShareReportsOneFindingPerFile],
  ["open-file-share reads each service", testOpenFileShareReadsEachService],
  ["open-file-share skips limited shares", testOpenFileShareSkipsLimitedShares],
  ["open-file-share skips tests and can be disabled", testOpenFileShareSkipsTestsAndCanBeDisabled],
  ["privileged-pod-security reports one finding per file", testPrivilegedPodSecurityReportsOneFindingPerFile],
  ["privileged-pod-security reads each form", testPrivilegedPodSecurityReadsEachForm],
  ["privileged-pod-security skips stricter levels and other kinds", testPrivilegedPodSecuritySkipsStricterLevelsAndOtherKinds],
  ["privileged-pod-security skips tests and can be disabled", testPrivilegedPodSecuritySkipsTestsAndCanBeDisabled],
  ["passwordless-sudo reports one finding per file", testPasswordlessSudoReportsOneFindingPerFile],
  ["passwordless-sudo reads each form", testPasswordlessSudoReadsEachForm],
  ["passwordless-sudo skips limited grants", testPasswordlessSudoSkipsLimitedGrants],
  ["passwordless-sudo skips development and can be disabled", testPasswordlessSudoSkipsDevelopmentAndCanBeDisabled],
  ["default-snmp-community reports one finding per file", testDefaultSnmpCommunityReportsOneFindingPerFile],
  ["default-snmp-community reads each form", testDefaultSnmpCommunityReadsEachForm],
  ["default-snmp-community skips limited and client settings", testDefaultSnmpCommunitySkipsLimitedAndClientSettings],
  ["default-snmp-community skips tests and can be disabled", testDefaultSnmpCommunitySkipsTestsAndCanBeDisabled],
  ["assert-access-check reports one finding per file", testAssertAccessCheckReportsOneFindingPerFile],
  ["assert-access-check reads each language", testAssertAccessCheckReadsEachLanguage],
  ["assert-access-check skips other assertions", testAssertAccessCheckSkipsOtherAssertions],
  ["assert-access-check skips tests and can be disabled", testAssertAccessCheckSkipsTestsAndCanBeDisabled],
  ["insecure-git-source reports one finding per file", testInsecureGitSourceReportsOneFindingPerFile],
  ["insecure-git-source reads each form", testInsecureGitSourceReadsEachForm],
  ["insecure-git-source skips encrypted and local URLs", testInsecureGitSourceSkipsEncryptedAndLocalUrls],
  ["insecure-git-source skips tests and can be disabled", testInsecureGitSourceSkipsTestsAndCanBeDisabled],
  ["long-lived-signed-url reports one finding per file", testLongLivedSignedUrlReportsOneFindingPerFile],
  ["long-lived-signed-url reads each SDK", testLongLivedSignedUrlReadsEachSdk],
  ["long-lived-signed-url skips short links and other settings", testLongLivedSignedUrlSkipsShortLinksAndOtherSettings],
  ["long-lived-signed-url skips tests and can be disabled", testLongLivedSignedUrlSkipsTestsAndCanBeDisabled],
  ["mutable-pending-intent reports one finding per file", testMutablePendingIntentReportsOneFindingPerFile],
  ["mutable-pending-intent reads each form", testMutablePendingIntentReadsEachForm],
  ["mutable-pending-intent skips explicit and immutable intents", testMutablePendingIntentSkipsExplicitAndImmutableIntents],
  ["mutable-pending-intent skips tests and can be disabled", testMutablePendingIntentSkipsTestsAndCanBeDisabled],
  ["supabase-missing-rls reports one finding per file", testSupabaseMissingRlsReportsOneFindingPerFile],
  ["supabase-missing-rls reads each form", testSupabaseMissingRlsReadsEachForm],
  ["supabase-missing-rls skips protected objects", testSupabaseMissingRlsSkipsProtectedObjects],
  ["supabase-missing-rls skips other projects and can be disabled", testSupabaseMissingRlsSkipsOtherProjectsAndCanBeDisabled],
  ["default-credentials reports one finding per file", testDefaultCredentialsReportsOneFindingPerFile],
  ["default-credentials reads each form", testDefaultCredentialsReadsEachForm],
  ["default-credentials skips real and referenced passwords", testDefaultCredentialsSkipsRealAndReferencedPasswords],
  ["default-credentials skips development and can be disabled", testDefaultCredentialsSkipsDevelopmentAndCanBeDisabled],
  ["database-api-no-auth reports one finding per file", testDatabaseApiNoAuthReportsOneFindingPerFile],
  ["database-api-no-auth reads each service", testDatabaseApiNoAuthReadsEachService],
  ["database-api-no-auth skips protected services", testDatabaseApiNoAuthSkipsProtectedServices],
  ["database-api-no-auth skips local stacks and can be disabled", testDatabaseApiNoAuthSkipsLocalStacksAndCanBeDisabled],
  ["open-package-registry reports one finding per file", testOpenPackageRegistryReportsOneFindingPerFile],
  ["open-package-registry reads each registry", testOpenPackageRegistryReadsEachRegistry],
  ["open-package-registry skips protected registries", testOpenPackageRegistrySkipsProtectedRegistries],
  ["open-package-registry skips local stacks and can be disabled", testOpenPackageRegistrySkipsLocalStacksAndCanBeDisabled],
  ["eks-wildcard-trust reports one finding per file", testEksWildcardTrustReportsOneFindingPerFile],
  ["eks-wildcard-trust reads each form", testEksWildcardTrustReadsEachForm],
  ["eks-wildcard-trust skips named service accounts", testEksWildcardTrustSkipsNamedServiceAccounts],
  ["eks-wildcard-trust skips tests and can be disabled", testEksWildcardTrustSkipsTestsAndCanBeDisabled],
  ["gcp-workload-identity-trust reports one finding per file", testGcpWorkloadIdentityTrustReportsOneFindingPerFile],
  ["gcp-workload-identity-trust reads each form", testGcpWorkloadIdentityTrustReadsEachForm],
  ["gcp-workload-identity-trust skips restricted providers", testGcpWorkloadIdentityTrustSkipsRestrictedProviders],
  ["gcp-workload-identity-trust skips tests and can be disabled", testGcpWorkloadIdentityTrustSkipsTestsAndCanBeDisabled],
  ["webview-file-access reports one finding per file", testWebviewFileAccessReportsOneFindingPerFile],
  ["webview-file-access reads each platform", testWebviewFileAccessReadsEachPlatform],
  ["webview-file-access skips settings left off", testWebviewFileAccessSkipsSettingsLeftOff],
  ["webview-file-access skips libraries and can be disabled", testWebviewFileAccessSkipsLibrariesAndCanBeDisabled],
  ["text output lists findings by severity", testRenderTextListsFindingsBySeverity],
  ["text output shows info findings when asked", testRenderTextShowsInfoFindingsWhenAsked],
  ["text output is colored only when asked", testRenderTextColorsOnlyWhenAsked],
  ["text output shows control characters from the pull request", testRenderTextShowsControlCharactersFromThePullRequest],
  ["text output without findings", testRenderTextWithoutFindings],
  ["insecure-web-config reports CORS with credentials", testInsecureWebConfigReportsCorsWithCredentials],
  ["insecure-web-config reports cookies and debug modes", testInsecureWebConfigReportsCookiesAndDebug],
  ["insecure-web-config reports SameSite=None cookies", testInsecureWebConfigReportsSameSiteNone],
  ["insecure-web-config skips safe settings", testInsecureWebConfigSkipsSafeSettings],
  ["file-permissions reports shell and Docker modes", testFilePermissionsReportsShellAndDocker],
  ["file-permissions reports chmod and umask calls in code", testFilePermissionsReportsCodeCalls],
  ["file-permissions skips safe modes and other files", testFilePermissionsSkipsSafeModes],
  ["kubernetes-rbac reports cluster-wide grants", testKubernetesRbacReportsClusterWideGrants],
  ["kubernetes-rbac reports wildcards and escalation verbs", testKubernetesRbacReportsWildcardsAndEscalation],
  ["kubernetes-rbac skips narrow roles and other files", testKubernetesRbacSkipsNarrowRolesAndOtherFiles],
  ["insecure-infrastructure reports Terraform settings", testInsecureInfrastructureReportsTerraform],
  ["insecure-infrastructure reports templates and policy documents", testInsecureInfrastructureReportsTemplatesAndPolicies],
  ["insecure-infrastructure skips safe settings", testInsecureInfrastructureSkipsSafeSettings],
  ["dockerfile-risk reports each kind of risk", testDockerfileRiskReportsEachKind],
  ["dockerfile-risk skips safe instructions", testDockerfileRiskSkipsSafeInstructions],
  ["dockerfile-risk reads continued lines and context", testDockerfileRiskReadsContinuedLinesAndContext],
  ["dockerfile-risk only reads Dockerfiles", testDockerfileRiskOnlyReadsDockerfiles],
  ["scoped npm packages are dependency changes", testScopedNpmPackagesAreDependencyChanges],
  ["scoped npm packages go through the dependency rules", testScopedNpmPackagesGoThroughTheDependencyRules],
  ["the AI summary is off by default", testAiSummaryIsOffByDefault],
  ["the AI summary request sends only the redacted reviewed diff", testSummaryRequestSendsOnlyTheRedactedReviewedDiff],
  ["the AI summary request stays within the character budget", testSummaryRequestStaysWithinTheCharacterBudget],
  ["the AI summary reply is validated and grounded in the diff", testSummaryReplyIsValidatedAndGrounded],
  ["a failed AI summary is reported instead of thrown", testFailedSummaryIsReportedInsteadOfThrown],
  ["the Anthropic provider asks for structured output", testAnthropicProviderAsksForStructuredOutput],
  ["the Anthropic provider rejects refusals and cut-off replies", testAnthropicProviderRejectsRefusalsAndCutOffReplies],
  ["the AI summary cannot change the review", testAiSummaryCannotChangeTheReview],
  ["rule patterns stay linear on long lines", testRulePatternsStayLinearOnLongLines],
  ["path overrides change severity for matching files", testPathOverridesChangeSeverityForMatchingFiles],
  ["path overrides reject unknown rules and empty paths", testPathOverridesRejectUnknownRulesAndEmptyPaths],
  ["encoded prompt injection does not change the review", testEncodedPromptInjectionDoesNotChangeTheReview],
  ["tag character instructions are reported and not echoed", testTagCharacterInstructionsAreReportedAndNotEchoed],
  ["plan line comments creates, updates, and resolves", testPlanLineCommentsCreatesUpdatesAndResolves],
  ["plan line comments keeps resolved comments quiet and caps the count", testPlanLineCommentsKeepsResolvedCommentsQuietAndCapsTheCount],
  ["render line comment escapes finding text", testRenderLineCommentEscapesFindingText],
  ["README lists every rule", testReadmeListsEveryRule],
  ["the pre-commit and GitLab examples pin the current version", testInstallExamplesPinTheCurrentVersion],
  ["configuration docs list every rule by area", testConfigurationDocsListEveryRuleByArea],
  ["configuration docs name every rule", testConfigurationDocsNameEveryRule],
  ["every rule links to its documentation", testEveryRuleLinksToItsDocumentation],
  ["risky-api rule reports risky calls in each language", testRiskyApiRuleReportsEachLanguage],
  ["risky-api rule reports a single call", testRiskyApiRuleReportsASingleCall],
  ["risky-api rule ignores lookalike calls", testRiskyApiRuleIgnoresLookalikes],
  ["risky-api rule skips tests, docs, and removed lines", testRiskyApiRuleSkipsTestsDocsAndRemovedLines],
  ["risky-api rule can be disabled", testRiskyApiRuleCanBeDisabled],
  ["risky-api rule covers aliases and common shell forms", testRiskyApiRuleCoversAliasesAndShellForms],
  ["risky-api rule ignores definitions and safe loaders", testRiskyApiRuleIgnoresDefinitionsAndSafeLoaders],
  ["risky-api rule skips comments, docstrings, and minified lines", testRiskyApiRuleSkipsCommentsDocstringsAndMinifiedLines],
  ["failingFindings follows the check.failOn threshold", testFailingFindingsFollowsThreshold],
  ["describeFailure names the threshold", testDescribeFailureNamesThreshold],
  ["config never fails the check by default", testConfigNeverFailsByDefault],
  ["redactChangedFiles does not mutate original files", testRedactChangedFilesDoesNotMutateOriginal],
  ["renderMarkdown renders stable review sections", testRenderMarkdown],
  ["renderMarkdown hides info findings by default", testRenderMarkdownHidesLowSeverityByDefault],
  [
    "renderMarkdown includes info findings when enabled",
    testRenderMarkdownIncludesLowSeverityWhenEnabled
  ],
  ["renderAnnotations maps severities to workflow commands", testRenderAnnotationsMapsSeverityToCommands],
  ["renderAnnotations skips findings without a file", testRenderAnnotationsSkipsFindingsWithoutFile],
  ["renderAnnotations hides info findings by default", testRenderAnnotationsHidesInfoByDefault],
  ["renderAnnotations includes the line and recommendation", testRenderAnnotationsIncludesLineAndRecommendation],
  ["renderAnnotations escapes pull request content", testRenderAnnotationsEscapesPullRequestContent],
  ["config disables annotations by default", testConfigDisablesAnnotationsByDefault],
  ["renderMarkdown keeps hostile file paths inert", testRenderMarkdownKeepsHostilePathsInert],
  ["renderMarkdown fences backticks in file paths", testRenderMarkdownFencesBackticksInPaths],
  ["renderMarkdown escapes finding text", testRenderMarkdownEscapesFindingText],
  ["GitHub client sends authenticated JSON requests", testRequestSendsAuthenticatedJson],
  ["GitHub client returns undefined for 204 responses", testRequestReturnsUndefinedForNoContent],
  ["GitHub client fails with the response status", testRequestFailsWithStatus],
  ["GitHub client paginates until a short batch", testPaginateFollowsPagesUntilShortBatch],
  ["GitHub client stops paginating at the page limit", testPaginateStopsAtPageLimit],
  ["GitHub client truncates error details", testRequestTruncatesErrorDetails],
  ["GitHub client sets a request timeout", testRequestUsesTimeoutSignal],
  ["GitHub client sends requests to the configured API URL", testRequestUsesConfiguredApiUrl],
  ["resolveGitHubApiUrl defaults to api.github.com", testResolveGitHubApiUrlDefaultsToGitHubCom],
  ["resolveGitHubApiUrl normalizes Enterprise Server URLs", testResolveGitHubApiUrlNormalizesEnterpriseUrls],
  ["resolveGitHubApiUrl rejects invalid values", testResolveGitHubApiUrlRejectsInvalidValues],
  ["fetchPullRequestFiles normalizes the API response", testFetchPullRequestFilesNormalizesResponse],
  ["upsert creates a comment when the marker is missing", testUpsertCreatesCommentWhenMarkerIsMissing],
  ["upsert updates the existing Prism Review comment", testUpsertUpdatesExistingComment],
  ["upsert updates the most recent Prism Review comment", testUpsertUpdatesMostRecentMarkerComment],
  ["upsert ignores the marker in comments written by people", testUpsertIgnoresMarkerInHumanComments],
  ["upsert ignores bot comments that do not start with the marker", testUpsertIgnoresBotCommentsWithoutLeadingMarker],
  ["append mode always creates a new comment", testAppendModeAlwaysCreatesComment],
  ["upsert mode updates the existing comment", testUpsertModeUpdatesExistingComment],
  ["limitPatchSizes omits oversized patches", testLimitPatchSizesOmitsOversizedPatches],
  ["limitPatchSizes measures patches in bytes", testLimitPatchSizesCountsBytes],
  ["oversized patch rule reports omitted patches", testOversizedPatchRuleReportsOmittedPatches],
  ["prepareChangedFiles limits patches before redacting", testPrepareChangedFilesLimitsThenRedacts],
  ["redactSecrets keeps allowlisted values", testRedactSecretsKeepsAllowlistedValues],
  ["redactSecrets keeps allowlisted assignments", testRedactSecretsKeepsAllowlistedAssignments],
  ["redaction allowlist does not shield other secrets", testAllowlistDoesNotShieldOtherSecrets],
  ["config rejects invalid allowlist patterns", testConfigRejectsInvalidAllowlistPattern],
  ["prepareChangedFiles applies the redaction allowlist", testPrepareChangedFilesAppliesAllowlist],
  ["parseConfig applies defaults to partial config", testParseConfigAppliesDefaults],
  ["parseConfig fills the defaults of nested sections", testParseConfigFillsNestedDefaults],
  ["parseConfig treats an empty file as defaults", testParseConfigTreatsEmptyFileAsDefaults],
  ["parseConfig reports the source and field of invalid values", testParseConfigReportsSourceAndField],
  ["parseConfig labels errors at the document root", testParseConfigLabelsRootErrors],
  ["parseConfig reports YAML syntax errors with the source", testParseConfigReportsYamlErrors],
  ["parseUnifiedDiff records the source of renames", testParseUnifiedDiffRecordsRenameSource],
  ["parseUnifiedDiff reads the rename source from the rename line", testParseUnifiedDiffReadsRenameSourceFromRenameLine],
  ["config change rule flags the default config file", testConfigChangeRuleFlagsDefaultConfig],
  ["config change rule follows the configured path", testConfigChangeRuleUsesConfiguredPath],
  ["config change rule flags a renamed config file", testConfigChangeRuleFlagsRenamedConfig],
  ["fetchRepositoryFile decodes base64 file content", testFetchRepositoryFileDecodesContent],
  ["fetchRepositoryFile returns undefined for missing files", testFetchRepositoryFileReturnsUndefinedWhenMissing],
  ["fetchRepositoryFile rejects directories", testFetchRepositoryFileRejectsDirectories],
  ["fetchRepositoryFile rejects symlinks and submodules", testFetchRepositoryFileRejectsSymlinksAndSubmodules],
  ["fetchRepositoryFile rejects content it cannot decode", testFetchRepositoryFileRejectsUnreadableContent],
  ["fetchRepositoryFile propagates other API errors", testFetchRepositoryFilePropagatesOtherErrors],
  ["readInputs reads the variable names the runner sets", testReadInputsReadsRunnerVariableNames],
  ["readInputs defaults the config path", testReadInputsDefaultsConfigPath],
  ["readInputs normalizes the config path", testReadInputsNormalizesConfigPath],
  ["readInputs rejects config paths outside the repository", testReadInputsRejectsPathsOutsideRepository],
  ["loadBaseBranchConfig parses the base branch file", testLoadBaseBranchConfigParsesBaseFile],
  ["loadBaseBranchConfig returns undefined when the file is missing", testLoadBaseBranchConfigReturnsUndefinedWhenMissing],
  ["loadBaseBranchConfig names the base commit in errors", testLoadBaseBranchConfigNamesBaseCommitInErrors],
  ["loadBaseBranchConfig follows extends", testLoadBaseBranchConfigFollowsExtends],
  ["loadBaseBranchConfig rejects bad extends", testLoadBaseBranchConfigRejectsBadExtends],
  ["parseExtends reads paths in this and other repositories", testParseExtendsReadsBothForms],
  ["resolveConfig limits how deep extends goes", testResolveConfigLimitsTheDepth],
  ["resolveConfig validates the merged settings", testResolveConfigRejectsInvalidMergedSettings],
  ["config-change reports files the configuration extends", testConfigChangeReportsExtendedFiles]
];

for (const [name, test] of tests) {
  await test();
  console.log(`ok - ${name}`);
}

console.log(`${tests.length} test(s) passed.`);
