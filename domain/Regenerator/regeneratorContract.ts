import Web3 from "web3"
import RegeneratorRulesJson from "./RegeneratorRules.json"
import { RegeneratorContractProps } from "./types";
import { CONTRACTS } from "@/lib/contracts";

const provider = new Web3(process.env.NEXT_PUBLIC_RPC_URL)
const contract = new provider.eth.Contract(RegeneratorRulesJson.abi, CONTRACTS.RegeneratorRules)

async function getRegenerator({ address }: { address: string }): Promise<RegeneratorContractProps> {
  const response = await contract.methods.getRegenerator(address).call() as RegeneratorContractProps;
  return response;
}

async function regeneratorsAddress({ id }: { id: number }): Promise<string> {
  const response = await contract.methods.regeneratorsAddress(id).call() as string;
  return response;
}

export interface CoordinateContractProps {
  latitude: string;
  longitude: string;
}

async function getCoordinates({ address }: { address: string }): Promise<CoordinateContractProps[]> {
  const response = await contract.methods.getCoordinates(address).call() as CoordinateContractProps[];
  return response;
}

export const regeneratorContract = {
  getRegenerator,
  regeneratorsAddress,
  getCoordinates
}