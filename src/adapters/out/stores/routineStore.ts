import { create } from 'zustand'
import type { Routine, CreateRoutineInput, UpdateRoutineInput } from '@/core/domain/entities/Routine'
import type { TodayRoutineItem } from '@/core/use-cases/GetTodayRoutinesUseCase'
import { GetTodayRoutinesUseCase } from '@/core/use-cases/GetTodayRoutinesUseCase'
import { CheckRoutineUseCase } from '@/core/use-cases/CheckRoutineUseCase'
import { CreateRoutineUseCase } from '@/core/use-cases/CreateRoutineUseCase'
import { UpdateRoutineUseCase } from '@/core/use-cases/UpdateRoutineUseCase'
import { DeleteRoutineUseCase } from '@/core/use-cases/DeleteRoutineUseCase'
import { PublishRoutineUseCase } from '@/core/use-cases/PublishRoutineUseCase'
import { CopyRoutineUseCase } from '@/core/use-cases/CopyRoutineUseCase'
import { MockRoutineRepository, MOCK_USER_ID } from '../api/MockRoutineRepository'
import { MockRoutineLogRepository } from '../api/MockRoutineLogRepository'

// API 연동 시 아래 두 줄만 교체하면 됩니다
// import { ApiRoutineRepository } from '../api/ApiRoutineRepository'
// import { ApiRoutineLogRepository } from '../api/ApiRoutineLogRepository'
const routineRepo = new MockRoutineRepository()
const logRepo = new MockRoutineLogRepository()

const getTodayUseCase = new GetTodayRoutinesUseCase(routineRepo, logRepo)
const checkUseCase = new CheckRoutineUseCase(logRepo)
const createUseCase = new CreateRoutineUseCase(routineRepo)
const updateUseCase = new UpdateRoutineUseCase(routineRepo)
const deleteUseCase = new DeleteRoutineUseCase(routineRepo)
const publishUseCase = new PublishRoutineUseCase(routineRepo)
const copyUseCase = new CopyRoutineUseCase(routineRepo)

const today = () => new Date().toISOString().slice(0, 10)

interface RoutineStore {
  todayItems: TodayRoutineItem[]
  myRoutines: Routine[]
  publicRoutines: Routine[]
  isLoading: boolean

  loadToday: () => void
  loadMyRoutines: () => void
  loadPublicRoutines: () => void
  toggleCheck: (routineId: string) => void
  addRoutine: (input: CreateRoutineInput) => Routine
  editRoutine: (id: string, input: UpdateRoutineInput) => Routine
  removeRoutine: (id: string) => void
  publishRoutine: (id: string) => void
  copyRoutine: (routineId: string) => void
}

export const useRoutineStore = create<RoutineStore>((set, get) => ({
  todayItems: [],
  myRoutines: [],
  publicRoutines: [],
  isLoading: false,

  loadToday: () => {
    set({ isLoading: true })
    const items = getTodayUseCase.execute(MOCK_USER_ID, today())
    set({ todayItems: items, isLoading: false })
  },

  loadMyRoutines: () => {
    const routines = routineRepo.findAll(MOCK_USER_ID)
    set({ myRoutines: routines })
  },

  loadPublicRoutines: () => {
    const routines = routineRepo.findPublic()
    set({ publicRoutines: routines })
  },

  toggleCheck: (routineId: string) => {
    checkUseCase.execute(MOCK_USER_ID, routineId, today())
    const items = getTodayUseCase.execute(MOCK_USER_ID, today())
    set({ todayItems: items })
  },

  addRoutine: (input: CreateRoutineInput) => {
    const routine = createUseCase.execute(MOCK_USER_ID, input)
    const items = getTodayUseCase.execute(MOCK_USER_ID, today())
    const myRoutines = routineRepo.findAll(MOCK_USER_ID)
    set({ todayItems: items, myRoutines })
    return routine
  },

  editRoutine: (id: string, input: UpdateRoutineInput) => {
    const routine = updateUseCase.execute(id, input)
    const myRoutines = routineRepo.findAll(MOCK_USER_ID)
    const items = getTodayUseCase.execute(MOCK_USER_ID, today())
    set({ myRoutines, todayItems: items })
    return routine
  },

  removeRoutine: (id: string) => {
    deleteUseCase.execute(id)
    const myRoutines = routineRepo.findAll(MOCK_USER_ID)
    const items = getTodayUseCase.execute(MOCK_USER_ID, today())
    set({ myRoutines, todayItems: items })
  },

  publishRoutine: (id: string) => {
    publishUseCase.execute(id)
    const myRoutines = routineRepo.findAll(MOCK_USER_ID)
    set({ myRoutines })
  },

  copyRoutine: (routineId: string) => {
    copyUseCase.execute(routineId, MOCK_USER_ID)
    const myRoutines = routineRepo.findAll(MOCK_USER_ID)
    const items = getTodayUseCase.execute(MOCK_USER_ID, today())
    set({ myRoutines, todayItems: items })
  },
}))
