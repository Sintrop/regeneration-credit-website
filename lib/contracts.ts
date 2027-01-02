/** Regeneration Credit v2 contracts on the Sintrop Impact Blockchain (chain id 250225). */
export const CONTRACTS = {
  RegenerationCredit: "0x3130e3B0D5A7383D70f199257Da6080615040D2F",
  RegenerationCreditImpact: "0x921F0455B74F7584da5D464E25446e627b14C442",
  CommunityRules: "0x81f438F0CC277E20ec571Ac126DFcA6f9D54E239",
  InvitationRules: "0x309195aF53e1d0b04e7b37F3cA316cd85bD118B9",
  RegeneratorRules: "0x30E165a6130a0b98495b93B1c232Fb8715E536Af",
  InspectorRules: "0x1136D0751F7aFF8bE7304F93e35Ab52479093996",
  ResearcherRules: "0x3bfa397Ff73F662802ba7b161B593E36Ee2e63ce",
  DeveloperRules: "0x794a08BC2Be91e72b73CEFcdF9f6cc50586cb310",
  ContributorRules: "0x01ba98e4d47Fa0857F4dB2d33EC037d17255b85F",
  ActivistRules: "0x9E6B6d593F0b7542a30Ab7c3C6c75FDb42b0a5DA",
  SupporterRules: "0xC5E9fa680E1eE01A38ABA1866f0083Db01FF76BD",
  InspectionRules: "0xbDdeCC6A46D8c5FC09888a613f8B49b5F1102505",
  RegenerationIndexRules: "0x1E0C631c09093d58fa87cD13e0588E33775718b7",
  ValidationRules: "0x673f2A91967440531ba99126d92623a5c9b0a69C",
  VoteRules: "0x39CF45D1AEB52B8b3eD5Ad01b6e06c1f5911F7B7",
  RegeneratorPool: "0x147755E11D1eF1dcADbC2213D6998bA814B0119b",
  InspectorPool: "0xB4C9665b747AC8515FC905e6Bb769acC9aFF5c15",
  ResearcherPool: "0xc8FFafc8D92d20f14A9316Ce54e3A4421bE9A244",
  DeveloperPool: "0x8EB96F6BfA70cb407E834Fe0e6d80482b6fe5675",
  ContributorPool: "0x6159C60d3002039e23E1b300aA7271F2433f1760",
  ActivistPool: "0xD0d6Cf12e02C72eE86f883B87F70DBbF9ae5A855",
  ValidationPool: "0x66469505cFAABcc6Fa41420D64356034639B885c",
} as const;

export type ContractName = keyof typeof CONTRACTS;

/** Peer-to-peer RC market. It is not part of the 22 core contracts. */
export const RC_MARKET_ADDRESS = "0xf72B05CcAEFf94512e92Fa9e4557b98e8Fd40180";

/** Token of the first version, replaced by the v2. */
export const RC_TOKEN_V1_ADDRESS = "0x24fD0C0eA35F00625094795aa105fcE15cb6f1Ed";

export const EXPLORER_URL = "https://explorer.sintrop.com";

export function explorerAddressUrl(address: string): string {
  return `${EXPLORER_URL}/address/${address}`;
}
