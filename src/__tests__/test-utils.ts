import { describe, expect, test as it, beforeEach, mock, spyOn } from "bun:test";
import type { IAgentRuntime, Memory, State, ModelType } from "@elizaos/core";

export { describe, expect, it, beforeEach, mock, spyOn };

export const createMockRuntime = (settings?: Record<string, any>): IAgentRuntime => {
    const mockRuntime = {
        agentId: "test-agent-id",
        serverUrl: "http://localhost:3000",
        databaseAdapter: {
            init: mock(() => {}),
            close: mock(() => {}),
            getAgent: mock(() => {}),
            createAgent: mock(() => {}),
            updateAgent: mock(() => {}),
            listAgents: mock(() => {}),
            deleteAgent: mock(() => {}),
            createMemory: mock(() => {}),
            getMemories: mock(() => {}),
            getMemoriesByRoomIds: mock(() => {}),
            getMemoryById: mock(() => {}),
            getCachedEmbeddings: mock(() => {}),
            searchMemories: mock(() => {}),
            searchMemoriesByEmbedding: mock(() => {}),
            updateGoal: mock(() => {}),
            getGoals: mock(() => {}),
            updateGoalStatus: mock(() => {}),
            createGoal: mock(() => {}),
            removeGoal: mock(() => {}),
            removeMemory: mock(() => {}),
            removeAllMemories: mock(() => {}),
            countMemories: mock(() => {}),
            getGoalById: mock(() => {}),
            getRoomsForParticipant: mock(() => {}),
            getRoomsForParticipants: mock(() => {}),
            createRoom: mock(() => {}),
            removeRoom: mock(() => {}),
            getRoomMemories: mock(() => {}),
            getRoomMemoriesByIds: mock(() => {}),
            getActorDetails: mock(() => {}),
            saveRequest: mock(() => {}),
            getActorDetailsById: mock(() => {}),
            updateActorDetails: mock(() => {}),
            createRelationship: mock(() => {}),
            getRelationship: mock(() => {}),
            getRelationships: mock(() => {}),
            log: mock(() => {}),
            getMemoriesByIds: mock(() => {}),
        },
        messageManager: {
            createMemory: mock(() => {}),
            getMemories: mock(() => {}),
            getMemoriesByRoomIds: mock(() => {}),
            updateRecentMessageState: mock(async (state: State) => state),
        },
        descriptionManager: {
            getAgentDescription: mock(() => "Test description"),
            getSystemDescription: mock(() => "Test system"),
        },
        loreManager: {
            addLore: mock(() => {}),
            getLore: mock(() => []),
            removeLore: mock(() => {}),
        },
        getSetting: mock((key: string) => {
            if (settings && settings[key] !== undefined) return settings[key];
            if (key === "DESK_EXCHANGE_PRIVATE_KEY") return "test-private-key";
            if (key === "DESK_EXCHANGE_NETWORK") return "testnet";
            return null;
        }),
        getConversationLength: mock(() => 10),
        serverUrl: "http://localhost:3000",
        composeState: mock(async () => ({
            userId: "test-user",
            agentId: "test-agent",
            roomId: "test-room",
            bio: "Test bio",
            lore: "Test lore",
            messageDirections: "Test directions",
            postInstructions: "Test instructions",
            actors: "",
            actorsData: [],
            roomDescription: "Test room",
            goals: "Test goals",
            goalsData: [],
            recentMessages: "Test messages",
            recentMessagesData: [],
            recentInteractionsData: [],
            recentGoals: "",
            recentGoalsData: [],
        })),
        updateRecentMessageState: mock(async (state: State) => state),
        processActions: mock(() => {}),
        evaluate: mock(() => {}),
        ensureParticipantExists: mock(() => {}),
        ensureUserExists: mock(() => {}),
        ensureParticipantInRoom: mock(() => {}),
        registerAction: mock(() => {}),
        executeAction: mock(() => {}),
        ensureConnection: mock(() => {}),
        useModel: mock(() => {}),
        getMemoryById: mock(() => {}),
        createMemory: mock(() => {}),
        getMemoriesByIds: mock(() => {}),
        getActorDetails: mock(() => {}),
        getRelationship: mock(() => {}),
        getRelationships: mock(() => {}),
        registerService: mock(() => {}),
        getService: mock(() => {}),
        getServiceRegistry: mock(() => new Map()),
        registerProvider: mock(() => {}),
        getProvider: mock(() => {}),
        registerEvaluator: mock(() => {}),
        evaluateMessage: mock(() => {}),
        registerModel: mock(() => {}),
        getModel: mock(() => {}),
        complete: mock(() => {}),
        handleMessage: mock(() => {}),
        generateText: mock(() => {}),
        generateObject: mock(() => {}),
        embed: mock(() => {}),
        processResponse: mock(() => {}),
        formatMessages: mock(() => {}),
        formatMessage: mock(() => {}),
        formatSingleMessage: mock(() => {}),
        registerTemplate: mock(() => {}),
        getMemories: mock(() => []),
        getCachedEmbeddings: mock(() => {}),
        searchMemories: mock(() => []),
        searchMemoriesByEmbedding: mock(() => []),
        modelClass: "small",
        character: {
            name: "Test Agent",
            modelProvider: "anthropic",
            settings: {
                secrets: {},
                voice: {
                    model: "test",
                },
            },
        },
        providers: [],
        actions: [],
        services: new Map(),
        memory: {} as Memory,
        goals: [],
        currentGoal: undefined,
        messages: [],
    } as unknown as IAgentRuntime;

    return mockRuntime;
};

export const createMockMemory = (
    content: string,
    userId?: string
): Memory => ({
    id: "test-memory-id",
    userId: userId || "test-user",
    agentId: "test-agent",
    roomId: "test-room",
    content: {
        text: content,
        source: "direct",
    },
    createdAt: Date.now(),
});

export const createMockState = (): State => ({
    userId: "test-user",
    agentId: "test-agent",
    roomId: "test-room",
    bio: "Test bio",
    lore: "Test lore",
    messageDirections: "Test directions",
    postInstructions: "Test instructions",
    actors: "",
    actorsData: [],
    roomDescription: "Test room",
    goals: "Test goals",
    goalsData: [],
    recentMessages: "Test messages",
    recentMessagesData: ["Recent message 1", "Recent message 2"],
    recentInteractionsData: [],
    recentGoals: "",
    recentGoalsData: [],
});

export const setupMockHttpResponses = () => {
    const fetch = globalThis.fetch;
    
    globalThis.fetch = mock(() => Promise.resolve(new Response())) as unknown as typeof fetch;
    
    return {
        mockFetch: globalThis.fetch as any,
        restore: () => {
            globalThis.fetch = fetch;
        }
    };
};

export const mockAxiosResponse = (data: any, status = 200) => ({
    data,
    status,
    statusText: "OK",
    headers: {},
    config: {},
});