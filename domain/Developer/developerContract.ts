import Web3 from "web3"
import DeveloperRulesJson from "./DeveloperRules.json"
import { DeveloperContractProps, ReportContractProps } from "./types";
import { CONTRACTS } from "@/lib/contracts";

const provider = new Web3(process.env.NEXT_PUBLIC_RPC_URL)
const contract = new provider.eth.Contract(DeveloperRulesJson.abi, CONTRACTS.DeveloperRules)

async function getDeveloper({ address }: { address: string }): Promise<DeveloperContractProps> {
  const response = await contract.methods.getDeveloper(address).call() as DeveloperContractProps;
  return response;
}

async function developersAddress({ id }: { id: number }): Promise<string> {
  const response = await contract.methods.developersAddress(id).call() as string;
  return response;
}

async function reportsTotalCount(): Promise<number> {
  const response = await contract.methods.reportsTotalCount().call();
  return Number(String(response).replace("n", ""));
}

async function getReport({ id }: { id: number }): Promise<ReportContractProps> {
  const response = await contract.methods.getReport(id).call() as ReportContractProps;
  return response;
}

export const developerContract = {
  getDeveloper,
  developersAddress,
  reportsTotalCount,
  getReport
}