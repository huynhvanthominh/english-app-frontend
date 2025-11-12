'use client';
import { CellTable } from "@/components";
import { Vocabulary } from "@/gql/graphql";
import { useGetVocabulary } from "@/hooks/vocabulary";
import { ColumnDef, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState, } from "react";

declare module '@tanstack/react-table' {
  interface TableMeta<TData extends RowData> {
    updateData: (rowIndex: number, columnId: string, value: unknown) => void
  }
} 123

// Give our default column cell renderer editing superpowers!
const defaultColumn: Partial<ColumnDef<Vocabulary>> = {
  cell: ({ getValue, row: { index }, column: { id }, table }) => {
    const initialValue = getValue()
    // We need to keep and update the state of the cell normally
    const [value, setValue] = useState(initialValue)

    // When the input is blurred, we'll call our table meta's updateData function
    const onBlur = () => {
      if (value !== initialValue) {
        table.options.meta?.updateData(index, id, value)
      }
    }

    // If the initialValue is changed external, sync it up with our state
    useEffect(() => {
      setValue(initialValue)
    }, [initialValue])
    console.log(111)
    return (
      <input
        value={value as string}
        onChange={e => setValue(e.target.value)}
        onBlur={onBlur}
      />
    )
  },
}

function useSkipper() {
  const shouldSkipRef = useRef(true)

  // Wrap a function with this to skip a pagination reset temporarily
  const skip = useCallback(() => {
    shouldSkipRef.current = false
  }, [])

  useEffect(() => {
    shouldSkipRef.current = true
  })

  return [shouldSkipRef.current, skip] as const
}


export default function Home() {

  const columns: ColumnDef<Vocabulary, unknown>[] = useMemo(() => (
    [{
      header: 'ID',
      accessorKey: 'id'
    }, {
      header: 'Vocabulary',
      accessorKey: 'vocabulary'
    }, {
      header: 'Created By',
      accessorKey: 'createdBy'
    }, {
      header: 'Created At',
      accessorKey: 'createdAt'
    }, {
      header: 'Updated By',
      accessorKey: 'updatedBy'
    }, {
      header: 'Updated At',
      accessorKey: 'updatedAt'
    }]
  ), []);

  const init: Vocabulary = {
    id: '',
    vocabulary: '',
    createdBy: '',
    createdAt: '',
    updatedBy: '',
    updatedAt: ''
  };

  const { data: vocabulary } = useGetVocabulary();
  const [data, setData] = useState<Vocabulary[]>([]);
  const rerender = useReducer(() => ({}), {})[1]
  const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper()

  const table = useReactTable<Vocabulary>({
    data,
    columns,
    defaultColumn,
    columnResizeMode: 'onChange',
    columnResizeDirection: 'ltr',
    getCoreRowModel: getCoreRowModel(),
    autoResetPageIndex,
    debugAll: true,
    meta: {
      updateData: (rowIndex, columndId, value) => {
        skipAutoResetPageIndex()
        setData(old => {
          return old.map((row, index) => {
            if (index === rowIndex) {
              return {
                ...row,
                [columndId]: value
              }
            }
            return row;
          })
        })
      }
    }
  });

  useEffect(() => {
    setData(vocabulary?.data || [])
  }, [vocabulary]);

  return (
    <div className={'main-layout'}>
      <div className="main-layout-header">Vocabulary</div>
      <div className="main-layout-body">
        <CellTable
          table={table}
          actions={{
            onAdd: () => {
              setData(prev => {
                return [...prev, init];
              })
            }
          }}
        />
      </div>
    </div>
  );
}
