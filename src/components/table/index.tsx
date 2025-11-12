import { flexRender, Table } from "@tanstack/react-table"
import { forwardRef, memo, Ref } from "react"

interface ITableAction {
  onAdd?: () => void,
  onSave?: () => void,
}

interface ITableProps<T> {
  table: Table<T>,
  actions?: ITableAction
}

function _Table<T>(props: ITableProps<T>, ref: Ref<HTMLTableElement>) {
  const { table, actions } = props
  const { onAdd } = actions ?? {};
  const { getHeaderGroups, getFooterGroups, getRowModel } = table ?? {};
  return <div className="table-component">
    <div className="table-component action">
      {onAdd && <button onClick={onAdd}>Add</button>}
    </div>
    <div className="table-component table">
      <table ref={ref}>
        <thead>
          {getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id} colSpan={header.colSpan}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  <div
                    {...{
                      onDoubleClick: () => header.column.resetSize(),
                      onMouseDown: header.getResizeHandler(),
                      onTouchStart: header.getResizeHandler(),
                      className: `resizer ${table.options.columnResizeDirection
                        } ${header.column.getIsResizing() ? 'isResizing' : ''
                        }`,
                      style: {
                        transform:
                          false &&
                            header.column.getIsResizing()
                            ? `translateX(${(table.options.columnResizeDirection ===
                              'rtl'
                              ? -1
                              : 1) *
                            (table.getState().columnSizingInfo
                              .deltaOffset ?? 0)
                            }px)`
                            : '',
                      },
                    }}
                  />
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          {getFooterGroups().map(footerGroup => (
            <tr key={footerGroup.id}>
              {footerGroup.headers.map(header => (
                <th key={header.id} colSpan={header.colSpan}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                      header.column.columnDef.footer,
                      header.getContext()
                    )}
                </th>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
    </div>
    <div className="table-component pagination">
      <div>Select Item</div>
      <div>Select Page</div>
    </div>
  </div>
}

const _ForwardRef = forwardRef(_Table) as <T>(props: ITableProps<T> & { ref?: Ref<HTMLTableElement> }) => ReturnType<typeof _Table>

const CellTable = memo(_ForwardRef) as typeof _ForwardRef

export { CellTable }
