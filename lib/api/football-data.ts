import axios from 'axios';

const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
const BASE_URL = 'https://api.football-data.org/v4';

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-Auth-Token': API_KEY,
  },
});

export interface Match {
  id: number;
  utcDate: string;
  status: string;
  matchday: number;
  stage: string;
  homeTeam: { id: number; name: string; crest?: string };
  awayTeam: { id: number; name: string; crest?: string };
  score: {
    fullTime: { home: number | null; away: number | null };
    halfTime: { home: number | null; away: number | null };
  };
  competition: { id: number; name: string; code: string };
  season: { id: number; startDate: string; endDate: string; currentMatchday: number };
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  address: string;
  website: string;
  email: string;
  phone: string;
  founded: number;
  clubColors: string;
  venue: string;
  lastUpdated: string;
}

export interface Competition {
  id: number;
  name: string;
  code: string;
  areaName: string;
  emblem: string;
  plan: string;
  currentSeason: {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday: number;
    winner: any;
  };
}

// Get matches by date range
export async function getMatches(params?: {
  dateFrom?: string;
  dateTo?: string;
  status?: string;
  competitions?: string;
}) {
  try {
    const response = await client.get('/matches', { params });
    return response.data.matches as Match[];
  } catch (error) {
    console.error('Error fetching matches:', error);
    return [];
  }
}

// Get live matches
export async function getLiveMatches() {
  try {
    const response = await client.get('/matches?status=LIVE');
    return response.data.matches as Match[];
  } catch (error) {
    console.error('Error fetching live matches:', error);
    return [];
  }
}

// Get match details
export async function getMatchDetails(matchId: number) {
  try {
    const response = await client.get(`/matches/${matchId}`);
    return response.data as Match;
  } catch (error) {
    console.error('Error fetching match details:', error);
    return null;
  }
}

// Get team details
export async function getTeamDetails(teamId: number) {
  try {
    const response = await client.get(`/teams/${teamId}`);
    return response.data as Team;
  } catch (error) {
    console.error('Error fetching team details:', error);
    return null;
  }
}

// Get competition details
export async function getCompetitionDetails(competitionCode: string) {
  try {
    const response = await client.get(`/competitions/${competitionCode}`);
    return response.data as Competition;
  } catch (error) {
    console.error('Error fetching competition details:', error);
    return null;
  }
}

// Get matches for a specific competition
export async function getCompetitionMatches(competitionCode: string, params?: any) {
  try {
    const response = await client.get(`/competitions/${competitionCode}/matches`, { params });
    return response.data.matches as Match[];
  } catch (error) {
    console.error('Error fetching competition matches:', error);
    return [];
  }
}

// Get team matches
export async function getTeamMatches(teamId: number, params?: any) {
  try {
    const response = await client.get(`/teams/${teamId}/matches`, { params });
    return response.data.matches as Match[];
  } catch (error) {
    console.error('Error fetching team matches:', error);
    return [];
  }
}

// Get standings
export async function getStandings(competitionCode: string) {
  try {
    const response = await client.get(`/competitions/${competitionCode}/standings`);
    return response.data;
  } catch (error) {
    console.error('Error fetching standings:', error);
    return null;
  }
}
