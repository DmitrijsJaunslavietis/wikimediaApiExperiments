import { Button } from './Button';
import './components.scss';

interface PaginationProps {
    currentPage: number;
    onPageChange: (page: number) => void;
    offset: number;
    maxItems: number;
    totalItems: number;
}

export const Pagination = ({ ...props }: PaginationProps) => {
    const { currentPage, onPageChange, offset, maxItems, totalItems } = props;

    const totalPages = Math.ceil(totalItems / maxItems);
    const startItem = offset + 1;
    const endItem = Math.min(offset + maxItems, totalItems);

    return (
        <div className="pagination">
            {totalItems > 0 && (
                <div className='pagination-items-info'>
                    Showing {startItem} to {endItem} of {totalItems} items
                </div>
            )}
            {totalItems > maxItems && (
                <div className="pagination-controls">
                    <Button
                        disabled={currentPage === 1}
                        onClick={() => onPageChange(currentPage - 1)}
                    >
                        Previous
                    </Button>
                    <span>
                        Page {currentPage} of {totalPages}
                    </span>
                    <Button
                        disabled={currentPage === totalPages}
                        onClick={() => onPageChange(currentPage + 1)}
                    >
                        Next
                    </Button>
                </div>
            )}
        </div>
    );
};
