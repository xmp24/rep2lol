import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
lib.instala(lib.A[2], os.path.join(os.path.dirname(lib.OUT), lib.A[1]))
